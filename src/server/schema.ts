import { z } from 'zod'
import type { PropertyListingStatus } from '../lib/supabase/types'

const listingStatuses = ['draft', 'published', 'archived'] as const satisfies readonly PropertyListingStatus[]
const titleSchema = z.string().trim().min(1, 'Title is required').max(200)
const descriptionSchema = z.string().trim().max(5000)
const addressSchema = z.string().trim().min(1, 'Address is required').max(300)
const citySchema = z.string().trim().min(1, 'City is required').max(120)
const regionSchema = z.string().trim().max(120)
const postalCodeSchema = z.string().trim().max(20)
const countrySchema = z
  .string()
  .trim()
  .length(2, 'Country must be a two-letter code')
  .transform((country) => country.toUpperCase())

export const listingStatusSchema = z.enum(listingStatuses)

export const createListingSchema = z.object({
  title: titleSchema,
  description: descriptionSchema.optional().default(''),
  address_line1: addressSchema,
  city: citySchema,
  region: regionSchema.nullable().default(null),
  postal_code: postalCodeSchema.nullable().default(null),
  country: countrySchema.default('US'),
  price: z.coerce.number().nonnegative('Price must be zero or greater'),
  status: listingStatusSchema.default('draft'),
})

export const updateListingSchema = z.object({
  id: z.string().uuid('Listing id must be a valid UUID'),
  title: titleSchema.optional(),
  description: descriptionSchema.nullable().optional(),
  address_line1: addressSchema.optional(),
  city: citySchema.optional(),
  region: regionSchema.nullable().optional(),
  postal_code: postalCodeSchema.nullable().optional(),
  country: countrySchema.optional(),
  price: z.coerce.number().nonnegative('Price must be zero or greater').optional(),
  status: listingStatusSchema.optional(),
})

export type CreateListingInput = z.infer<typeof createListingSchema>
export type UpdateListingInput = z.infer<typeof updateListingSchema>