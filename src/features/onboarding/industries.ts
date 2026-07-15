import type { IndustryType } from '@/types/database'

export const INDUSTRIES: { value: IndustryType; label: string; description: string }[] = [
  {
    value: 'general_service',
    label: 'General service',
    description: 'Handyman, cleaning, contractor, or anything else.',
  },
  { value: 'restaurant', label: 'Restaurant', description: 'Dine-in, takeout, or delivery.' },
  { value: 'retail', label: 'Retail', description: 'In-person or online storefront.' },
  { value: 'salon', label: 'Salon', description: 'Hair, nails, or spa services.' },
  {
    value: 'professional_services',
    label: 'Professional services',
    description: 'Consulting, legal, accounting, and more.',
  },
  {
    value: 'health_wellness',
    label: 'Health & wellness',
    description: 'Fitness, therapy, or coaching.',
  },
]

export function industryLabel(value: IndustryType): string {
  return INDUSTRIES.find((i) => i.value === value)?.label ?? value
}
