import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { searchPropertiesByText } from '../../../lib/property-search'

const searchRequestSchema = z.object({
  query: z.string().trim().min(1, 'Query is required.').max(2000),
})

export const Route = createFileRoute('/api/properties/search')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown
        try {
          body = await request.json()
        } catch {
          return Response.json(
            { error: 'Request body must be valid JSON.' },
            { status: 400 },
          )
        }

        const parsed = searchRequestSchema.safeParse(body)
        if (!parsed.success) {
          return Response.json(
            { error: parsed.error.issues[0]?.message ?? 'Invalid search request.' },
            { status: 400 },
          )
        }

        try {
          const results = await searchPropertiesByText(parsed.data.query)
          return Response.json({ query: parsed.data.query, results })
        } catch (error) {
          console.error('Property search failed.', error)
          return Response.json(
            { error: 'Search failed. Please try again.' },
            { status: 500 },
          )
        }
      },
    },
  },
})
