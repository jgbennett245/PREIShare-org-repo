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
The brief requires create and read flows. Update and delete access is
constrained below, but user-facing edit/delete workflows and publishing or
archiving behavior remain outside the required brief.

## Ownership and deletion

- `owner_id` references `auth.users(id)` with `ON DELETE CASCADE`. Removing an
  auth user therefore removes that sponsor's listings; this design does not
  retain listings after account deletion.
- On insert, the server derives `owner_id` from the authenticated session.
  Never trust a client-supplied owner to select or change ownership. Updates
  must not change `owner_id`.
- Add an index on `owner_id` for sponsor-scoped listing reads. The primary key
  already indexes `id`.

## Row-level security

Enable RLS on `property_listings` and add these owner-scoped policies:

| Policy | Command | Rule |
|---|---|---|
| `property_listings_select_own` | `SELECT` | `owner_id = auth.uid()` |
| `property_listings_insert_own` | `INSERT` | `WITH CHECK (owner_id = auth.uid())` |
| `property_listings_update_own` | `UPDATE` | `USING (owner_id = auth.uid())` and `WITH CHECK (owner_id = auth.uid())` |
| `property_listings_delete_own` | `DELETE` | `owner_id = auth.uid()` |

No policy means no access: anonymous users have no listing access, and
authenticated sponsors cannot read, update, or delete another sponsor's rows.
The update `WITH CHECK` also prevents an owner from transferring a row by
changing `owner_id`. Do not add a public-read policy.

## Server and browser boundary

- Listing reads run through server-side loaders; creates and updates run
  through server-side actions. All use the signed-in user's session so RLS
  applies. The application must derive `owner_id` from that session on create
  and must not allow updates to change ownership.
- The service-role key and other privileged secrets are server-only. Browser
  code may use only intentionally exposed Supabase URL and anon/publishable
  values; those values do not bypass RLS.
- Do not commit real environment values. See
  [`supabase-env-checklist.md`](../setup/supabase-env-checklist.md).

## Deferred scope and open question

- Deferred: images/media, full-text search or embeddings, and multi-owner
  listings. Do not add tables, vector fields, or shared-owner behavior for
  these without a later product decision.
- Open question: may sponsors delete their own listings in the product, or
  should they only archive them? The owner-scoped `DELETE` policy defines the
  database boundary, not whether a delete action appears in the UI.

## Migration acceptance checks

- [ ] Create `property_listings` with the columns, defaults, and checks above.
- [ ] Reference `auth.users(id)` from `owner_id` with `ON DELETE CASCADE`.
- [ ] Add the `owner_id` index and enable RLS.
- [ ] Keep `updated_at` current with a before-update trigger.
- [ ] Add own-row `SELECT`, `INSERT`, `UPDATE`, and `DELETE` policies; update
  must use both `USING` and `WITH CHECK`; add no anonymous or public access.
- [ ] Verify inserts derive `owner_id` from the authenticated user and that a
  sponsor cannot read, update, or delete another sponsor's listings or change
  their own `owner_id`.
- [ ] Keep privileged keys out of browser code and committed environment files.
