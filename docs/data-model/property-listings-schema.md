# Property Listings Data Model

## Purpose and requirements

This design supports the sponsor workflow in
[`sponsor-auth-and-listings-brief.md`](../requirements/sponsor-auth-and-listings-brief.md):
authenticated sponsors create listings and read only their own listings from
PostgreSQL. The application must derive ownership from the signed-in Supabase
user, and privileged keys must remain server-only.

The brief does not prescribe listing attributes or lifecycle states. The
columns and status values below are the proposed initial model; the ownership,
create/read, and secret-boundary rules are the product requirements.

## Table: `property_listings`

| Column | PostgreSQL type | Nullable | Default / constraint | Purpose |
|---|---|---:|---|---|
| `id` | `uuid` | No | `gen_random_uuid()`; primary key | Listing identifier |
| `owner_id` | `uuid` | No | Foreign key to `auth.users(id)` | Sponsor who created the listing |
| `title` | `text` | No | — | Short listing name |
| `description` | `text` | Yes | — | Listing description |
| `address_line1` | `text` | No | — | Street address |
| `city` | `text` | No | — | City |
| `region` | `text` | Yes | — | State, province, or equivalent |
| `postal_code` | `text` | Yes | — | Postal code |
| `country` | `text` | No | Default `'US'` | ISO 3166-1 alpha-2 country code; US is the initial default |
| `price` | `numeric(12,2)` | No | Check `price >= 0` | Listing price |
| `status` | `text` | No | Default `'draft'`; check in `draft`, `published`, `archived` | Listing lifecycle state |
| `created_at` | `timestamptz` | No | `now()` | Creation time |
| `updated_at` | `timestamptz` | No | `now()`; refresh with a before-update trigger | Last-modified time |

Use a `text` column with a `CHECK` constraint for `status`, not a PostgreSQL
enum. This keeps the allowed initial states explicit while allowing a later
migration to change the set without managing a separately created enum type.
The brief only requires create and read flows; publishing, archiving, and
listing edits are not part of this sprint's required behavior.

## Ownership and deletion

- `owner_id` references `auth.users(id)` with `ON DELETE CASCADE`. Removing an
  auth user therefore removes that sponsor's listings; this design does not
  retain listings after account deletion.
- On insert, the server derives `owner_id` from the authenticated session.
  Never trust a client-supplied owner to select or change ownership.
- Add an index on `owner_id` for sponsor-scoped listing reads. The primary key
  already indexes `id`.

## Row-level security

Enable RLS on `property_listings`. For this sprint, create only the policies
needed for the brief's create/read contract:

| Policy | Command | Rule |
|---|---|---|
| `listings_select_own` | `SELECT` | `owner_id = auth.uid()` |
| `listings_insert_own` | `INSERT` | `WITH CHECK (owner_id = auth.uid())` |

No policy means no access: anonymous users have no listing access, and
authenticated sponsors cannot read another sponsor's rows. Do not add a
public-read policy. Add update/delete policies only if a later product
requirement includes those operations.

## Server and browser boundary

- Listing reads and creates run through server-side loaders/actions using the
  signed-in user's session, so RLS applies.
- The service-role key and other privileged secrets are server-only. Browser
  code may use only intentionally exposed Supabase URL and anon/publishable
  values; those values do not bypass RLS.
- Do not commit real environment values. See
  [`supabase-env-checklist.md`](../setup/supabase-env-checklist.md).

## Migration acceptance checks

- [ ] Create `property_listings` with the columns, defaults, and checks above.
- [ ] Reference `auth.users(id)` from `owner_id` with `ON DELETE CASCADE`.
- [ ] Add the `owner_id` index and enable RLS.
- [ ] Keep `updated_at` current with a before-update trigger.
- [ ] Add own-row `SELECT` and `INSERT` policies; add no anonymous or public
  listing access.
- [ ] Verify inserts derive `owner_id` from the authenticated user and that a
  sponsor cannot read another sponsor's listings.
- [ ] Keep privileged keys out of browser code and committed environment files.
