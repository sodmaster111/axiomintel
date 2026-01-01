# Supabase Migrations

## Apply migrations

1. Install the Supabase CLI.
2. Authenticate and link the project.
3. Run migrations from the repo root:

```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

## Notes

- Migrations live in `supabase/migrations`.
- Do not commit secrets; use `.env.example` for local config.
