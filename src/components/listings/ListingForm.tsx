export type ListingFormValues = {
  title: string
  address_line1: string
  city: string
  price: number
  description?: string
}

export type ListingFormProps = {
  onSubmit: (values: ListingFormValues) => void | Promise<void>
  submitLabel?: string
  errorMessage?: string | null
  isSubmitting?: boolean
}

export function ListingForm({
  onSubmit,
  submitLabel = 'Save listing',
  errorMessage = null,
  isSubmitting = false,
}: ListingFormProps) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        const form = event.currentTarget
        const data = new FormData(form)
        const description = String(data.get('description') ?? '').trim()

        void onSubmit({
          title: String(data.get('title') ?? ''),
          address_line1: String(data.get('address_line1') ?? ''),
          city: String(data.get('city') ?? ''),
          price: Number(data.get('price')),
          ...(description ? { description } : {}),
        })
      }}
    >
      {errorMessage ? (
        <p role="alert">{errorMessage}</p>
      ) : null}

      <div>
        <label htmlFor="listing-title">Title</label>
        <input id="listing-title" name="title" type="text" required disabled={isSubmitting} />
      </div>

      <div>
        <label htmlFor="listing-address">Street address</label>
        <input
          id="listing-address"
          name="address_line1"
          type="text"
          required
          disabled={isSubmitting}
        />
      </div>

      <div>
        <label htmlFor="listing-city">City</label>
        <input id="listing-city" name="city" type="text" required disabled={isSubmitting} />
      </div>

      <div>
        <label htmlFor="listing-price">Price</label>
        <input
          id="listing-price"
          name="price"
          type="number"
          min="0"
          step="0.01"
          required
          disabled={isSubmitting}
        />
      </div>

      <div>
        <label htmlFor="listing-description">Description</label>
        <textarea id="listing-description" name="description" disabled={isSubmitting} />
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving…' : submitLabel}
      </button>
    </form>
  )
}