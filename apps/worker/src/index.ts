import { Hono } from 'hono';
import { z } from 'zod';

type Bindings = {
  GROQ_API_KEY?: string;
  OPENROUTER_API_KEY?: string;
  ANTHROPIC_API_KEY?: string;
  STRIPE_WEBHOOK_SECRET?: string;
};

const app = new Hono<{ Bindings: Bindings }>();

type GenerateRequest = {
  prompt: string;
  model?: string;
};

type OpenAiResponse = {
  choices?: { message?: { content?: string } }[];
};

type AnthropicResponse = {
  content?: { text?: string }[];
};

const generateSchema = z.object({
  prompt: z.string().min(1).max(4000),
  model: z.string().optional()
});

app.get('/api/health', (c) => {
  return c.json({ status: 'ok', time: new Date().toISOString() });
});

app.post('/api/ai/generate', async (c) => {
  const body = await c.req.json().catch(() => null);
  const parsed = generateSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: 'Invalid request body.' }, 400);
  }

  const { prompt, model } = parsed.data;
  const env = c.env as Bindings;
  const attempts: { provider: string; error: string }[] = [];

  const groqResult = await callGroq(prompt, model, env.GROQ_API_KEY, attempts);
  if (groqResult) {
    return c.json(groqResult);
  }

  const openRouterResult = await callOpenRouter(prompt, model, env.OPENROUTER_API_KEY, attempts);
  if (openRouterResult) {
    return c.json(openRouterResult);
  }

  const anthropicResult = await callAnthropic(prompt, model, env.ANTHROPIC_API_KEY, attempts);
  if (anthropicResult) {
    return c.json(anthropicResult);
  }

  return c.json({ error: 'All providers failed.', attempts }, 502);
});

app.post('/api/stripe/webhook', async (c) => {
  const payload = await c.req.text();
  // TODO: verify Stripe signature using STRIPE_WEBHOOK_SECRET.
  return c.json({ received: true, length: payload.length });
});

app.notFound((c) => c.json({ error: 'Not found.' }, 404));
app.onError((err, c) => {
  console.error(err);
  return c.json({ error: 'Internal error.' }, 500);
});

async function callGroq(
  prompt: string,
  model: string | undefined,
  apiKey: string | undefined,
  attempts: { provider: string; error: string }[]
) {
  if (!apiKey) {
    attempts.push({ provider: 'groq', error: 'Missing API key.' });
    return null;
  }
  return openAiChatCompletion({
    provider: 'groq',
    url: 'https://api.groq.com/openai/v1/chat/completions',
    apiKey,
    prompt,
    model: model ?? 'llama-3.1-8b-instant',
    attempts
  });
}

async function callOpenRouter(
  prompt: string,
  model: string | undefined,
  apiKey: string | undefined,
  attempts: { provider: string; error: string }[]
) {
  if (!apiKey) {
    attempts.push({ provider: 'openrouter', error: 'Missing API key.' });
    return null;
  }
  return openAiChatCompletion({
    provider: 'openrouter',
    url: 'https://openrouter.ai/api/v1/chat/completions',
    apiKey,
    prompt,
    model: model ?? 'meta-llama/llama-3.1-8b-instruct',
    attempts,
    extraHeaders: {
      'HTTP-Referer': 'https://axiomintel.pages.dev',
      'X-Title': 'AxiomIntel'
    }
  });
}

async function callAnthropic(
  prompt: string,
  model: string | undefined,
  apiKey: string | undefined,
  attempts: { provider: string; error: string }[]
) {
  if (!apiKey) {
    attempts.push({ provider: 'anthropic', error: 'Missing API key.' });
    return null;
  }
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: model ?? 'claude-3-haiku-20240307',
        max_tokens: 512,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!response.ok) {
      attempts.push({ provider: 'anthropic', error: `HTTP ${response.status}` });
      return null;
    }

    const data = (await response.json()) as AnthropicResponse;
    const content = Array.isArray(data?.content)
      ? data.content.map((item) => item.text).join('')
      : '';

    return {
      provider: 'anthropic',
      content: content || 'No content returned.'
    };
  } catch (error) {
    attempts.push({ provider: 'anthropic', error: error instanceof Error ? error.message : 'Unknown error' });
    return null;
  }
}

async function openAiChatCompletion({
  provider,
  url,
  apiKey,
  prompt,
  model,
  attempts,
  extraHeaders
}: {
  provider: string;
  url: string;
  apiKey: string;
  prompt: string;
  model: string;
  attempts: { provider: string; error: string }[];
  extraHeaders?: Record<string, string>;
}) {
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        ...extraHeaders
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.6
      })
    });

    if (!response.ok) {
      attempts.push({ provider, error: `HTTP ${response.status}` });
      return null;
    }

    const data = (await response.json()) as OpenAiResponse;
    const content = data?.choices?.[0]?.message?.content ?? '';
    return {
      provider,
      content: content || 'No content returned.'
    };
  } catch (error) {
    attempts.push({ provider, error: error instanceof Error ? error.message : 'Unknown error' });
    return null;
  }
}

export default app;
