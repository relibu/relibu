import type { IndustryType } from '@/types/database'

export type Module = { key: string; label: string; description: string }

const COMMON: Module[] = [
  { key: 'customers', label: 'Customers', description: 'Manage your customer records.' },
  { key: 'invoices', label: 'Invoices', description: 'Bill customers and track payments.' },
]

const BY_INDUSTRY: Record<IndustryType, Module[]> = {
  general_service: [
    { key: 'jobs', label: 'Jobs', description: 'Schedule and dispatch work.' },
    { key: 'quotes', label: 'Quotes', description: 'Send estimates to customers.' },
  ],
  restaurant: [
    { key: 'menu', label: 'Menu', description: 'Manage items and pricing.' },
    { key: 'orders', label: 'Orders', description: 'Track dine-in and takeout.' },
  ],
  retail: [
    { key: 'inventory', label: 'Inventory', description: 'Track stock across locations.' },
    { key: 'sales', label: 'Sales', description: 'Log point-of-sale transactions.' },
  ],
  salon: [
    { key: 'bookings', label: 'Bookings', description: 'Manage appointments.' },
    { key: 'services', label: 'Services', description: 'Define services you offer.' },
  ],
  professional_services: [
    { key: 'clients', label: 'Clients', description: 'Track engagements and retainers.' },
    { key: 'projects', label: 'Projects', description: 'Plan and deliver work.' },
  ],
  health_wellness: [
    { key: 'appointments', label: 'Appointments', description: 'Manage sessions and packages.' },
    { key: 'programs', label: 'Programs', description: 'Design programs for clients.' },
  ],
}

export function modulesFor(industry: IndustryType): Module[] {
  return [...(BY_INDUSTRY[industry] ?? []), ...COMMON]
}
