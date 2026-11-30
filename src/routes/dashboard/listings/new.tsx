import { useState } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start'
import { ListingForm, type ListingFormValues } from '../../../components/listings/ListingForm'
import { createListing } from '../../../server/listings'

export const Route = createFileRoute('/dashboard/listings/new')({
  component: NewListingPage,
})

function NewListingPage() {
  const navigate = useNavigate()
  const createListingFn = useServerFn(createListing)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(values: ListingFormValues) {
    setErrorMessage(null)
    setIsSubmitting(true)

    try {
      const result = await createListingFn({ data: values })
      if (!result.ok) {
        setErrorMessage(result.error)
        return
      }

      await navigate({ to: '/dashboard/listings' })
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to save listing. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section aria-labelledby="new-listing-heading">
      <h1 id="new-listing-heading">Add a property listing</h1>
      <ListingForm
        errorMessage={errorMessage}
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        submitLabel="Create listing"
      />
    </section>
  )
}
