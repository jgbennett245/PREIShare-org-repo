export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type PropertyListingStatus = 'draft' | 'published' | 'archived'

export type Database = {
  public: {
    Tables: {
      property_listings: {
        Row: {
          id: string
          owner_id: string
          title: string
          description: string | null
          address_line1: string
          city: string
          region: string | null
          postal_code: string | null
          country: string
          price: number
          status: PropertyListingStatus
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          owner_id: string
          title: string
          description?: string | null
          address_line1: string
          city: string
          region?: string | null
          postal_code?: string | null
          country?: string
          price: number
          status?: PropertyListingStatus
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          owner_id?: string
          title?: string
          description?: string | null
          address_line1?: string
          city?: string
          region?: string | null
          postal_code?: string | null
          country?: string
          price?: number
          status?: PropertyListingStatus
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
