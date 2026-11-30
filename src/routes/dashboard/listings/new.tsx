import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ListingForm } from '../../../components/listings/ListingForm'
// import { createListing } from '~/server/listings'

export const Route = createFileRoute('/dashboard/listings/new')({
  component: NewListingPage,
})

function NewListingPage() {
  const navigate = useNavigate()

  async function handleSubmit(values: {
    title: string
    city: string
    description?: string
  }) {
    // Call createListing server function with validated values.
    // On success: navigate({ to: '/dashboard/listings' })
    // On failure: show an inline error message (do not swallow errors).
    void values
    void navigate
  }

  return (
    <section aria-labelledby="new-listing-heading">
      <h1 id="new-listing-heading">Add a property listing</h1>
      <ListingForm onSubmit={handleSubmit} submitLabel="Create listing" />
    </section>
  )
}
