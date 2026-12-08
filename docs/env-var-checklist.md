# Environment variable checklist

This checklist documents variable names only. Do not copy real values from the
Supabase dashboard into this file, `.env.example`, or TypeScript source.
`.env.example` must contain placeholders; keep real local values in ignored
files such as `.env.local`.

| Variable | Exposure | Used for | Never do this |
| --- | --- | --- | --- |
| `VITE_SUPABASE_URL` | Client-safe; the `VITE_` prefix exposes it to browser code. | Supabase project URL used to initialize the browser client and the user-scoped server client for auth/session operations. | Do not treat this URL as a secret or put credentials in it. |
| `VITE_SUPABASE_ANON_KEY` | Client-safe publishable key; the `VITE_` prefix exposes it to browser code. | Initializes the browser and user-scoped server clients. Requests use the signed-in user's session and remain subject to RLS; it does not provide admin bypass. | Do not replace it with a service-role key. |
| `SUPABASE_URL` | Server-only by convention; it has no `VITE_` prefix. | Optional server-side URL override for the server clients; they fall back to `VITE_SUPABASE_URL`. | Do not put credentials in the URL or expose server configuration to client code. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only secret. | Used only by the privileged server-side admin client; it bypasses RLS. | **Never** add a `VITE_` prefix, expose it to browser/client code, commit it, or use it for sponsor dashboard reads/writes. Use the session-aware server client for those so RLS applies. |
| `EMBEDDING_API_KEY` | Server-only secret. | Authenticates server-side requests to OpenAI `text-embedding-3-small` when generating property embeddings. | Never add a `VITE_` prefix, expose it to browser code, commit it, or log its value. |

## Checks

- [ ] `.env.example` contains placeholder values only.
- [ ] `.env`, `.env.local`, and other environment-specific local files are ignored by Git.
- [ ] No real keys or dashboard values are written into documentation or TypeScript.
- [ ] Browser and user-scoped requests use the public key and rely on RLS.
- [ ] A service-role key is configured only if a reviewed server-only admin use case requires it.

The browser and session-aware server clients read
`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in
[`src/lib/supabase.client.ts`](../src/lib/supabase.client.ts) and
[`src/lib/supabase.server.ts`](../src/lib/supabase.server.ts). The server
module reads optional `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` only when
constructing server clients.

The embedding generator reads `EMBEDDING_API_KEY` inside its server-only
function when it calls the embedding provider.
