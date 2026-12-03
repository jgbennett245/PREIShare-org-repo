# Environment variable checklist

This checklist documents variable names only. Do not copy real values from the
Supabase dashboard into this file, `.env.example`, or TypeScript source.
`.env.example` must contain placeholders; keep real local values in ignored
files such as `.env.local`.

| Variable | Exposure | Used for | Never do this |
| --- | --- | --- | --- |
| `VITE_SUPABASE_URL` | Client-safe; the `VITE_` prefix exposes it to browser code. | Supabase project URL used to initialize the browser client and the user-scoped server client for auth/session operations. | Do not treat this URL as a secret or put credentials in it. |
| `VITE_SUPABASE_ANON_KEY` | Client-safe publishable key; the `VITE_` prefix exposes it to browser code. | Initializes the browser and user-scoped server clients. Requests use the signed-in user's session and remain subject to RLS; it does not provide admin bypass. | Do not replace it with a service-role key. |
| `SUPABASE_URL` | Server-only by convention; it has no `VITE_` prefix. | Optional server-side URL setting from the template. The current checked-in TypeScript does not read it; the auth clients currently use `VITE_SUPABASE_URL`. | Do not assume that declaring it configures the current clients. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only secret. | Would authorize privileged server-side admin operations and bypass RLS if used. The current checked-in TypeScript does not read it. | **Never** add a `VITE_` prefix, expose it to browser/client code, commit it, or use it for user-scoped auth/session requests. |

## Checks

- [ ] `.env.example` contains placeholder values only.
- [ ] `.env`, `.env.local`, and other environment-specific local files are ignored by Git.
- [ ] No real keys or dashboard values are written into documentation or TypeScript.
- [ ] Browser and user-scoped requests use the public key and rely on RLS.
- [ ] A service-role key is configured only if a reviewed server-only admin use case requires it.

The client and server Supabase auth clients currently read
`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in
[`src/lib/supabase/client.ts`](../src/lib/supabase/client.ts) and
[`src/lib/supabase/server.ts`](../src/lib/supabase/server.ts).
