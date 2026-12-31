# Branding is fixed at build time

Each organization that runs PaperFlowAI builds its own app, so branding (app name, company name, logos,
favicon, primary color) comes from `NEXT_PUBLIC_*` variables that Next.js inlines during `next build`.
This keeps pages static and needs no settings storage or admin UI.

## Considered Options

- **Runtime environment variables**: one prebuilt image could serve every organization, but the root
  layout would have to read them on each request, which costs the static shell of every page.

## Consequences

- A branding change needs a rebuild. Restarting with new variables has no effect.
- A public prebuilt image can only carry the default PaperFlowAI branding.
