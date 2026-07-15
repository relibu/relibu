export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '14.5'
  }
  public: {
    Tables: {
      business_members: {
        Row: {
          business_id: string
          created_at: string
          id: string
          role: Database['public']['Enums']['member_role']
          user_id: string
        }
        Insert: {
          business_id: string
          created_at?: string
          id?: string
          role?: Database['public']['Enums']['member_role']
          user_id: string
        }
        Update: {
          business_id?: string
          created_at?: string
          id?: string
          role?: Database['public']['Enums']['member_role']
          user_id?: string
        }
      }
      businesses: {
        Row: {
          created_at: string
          id: string
          industry: Database['public']['Enums']['industry_type']
          name: string
          owner_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          industry: Database['public']['Enums']['industry_type']
          name: string
          owner_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          industry?: Database['public']['Enums']['industry_type']
          name?: string
          owner_id?: string
          updated_at?: string
        }
      }
    }
    Enums: {
      industry_type:
        | 'general_service'
        | 'restaurant'
        | 'retail'
        | 'salon'
        | 'professional_services'
        | 'health_wellness'
      member_role: 'owner' | 'admin' | 'staff'
    }
  }
}

export type IndustryType = Database['public']['Enums']['industry_type']
export type MemberRole = Database['public']['Enums']['member_role']
export type Business = Database['public']['Tables']['businesses']['Row']
export type BusinessMember = Database['public']['Tables']['business_members']['Row']
