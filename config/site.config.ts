/**
 * ★ THE MAIN FILE INTERNS EDIT ★
 *
 * Everything client-specific lives here. Change these values to rebrand the
 * whole site — no need to touch components or logic.
 */
export const siteConfig = {
  businessName: 'Intan Express Laundry',

  // Tenant slug — the `{slug}` segment of the backend's public routes
  // (`/public/<slug>/products`, `/orders`, …). Must match the tenant in the
  // backend. Only used when NEXT_PUBLIC_API_URL is set; otherwise local data.
  slug: 'intan-express-laundry',

  tagline: 'Laundry kilat kualitas hebat — bersih, rapi, higienis, tepat waktu.',
  logo: '',
  primaryColor: '#0369A1', 
  accentColor: '#F97316', 

  commerceMode: 'transfer' as const,

  coverImage:
    'https://images.unsplash.com/photo-1648116853709-6018f289c080?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',

  whatsappNumber: '085735002220', 

  bankAccount: {
    bank: '-', 
    accountNumber: '-', 
    accountName: 'Intan Express Laundry', 
  },

address: 'Jl. Garum (Timur Pasar Garum), Blitar, Jawa Timur',

mapsEmbedUrl:
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.0118339535884!2d112.2080328743276!3d-8.100274481021046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e78eda2fc95bf19%3A0xd36e8fd05ea9a94e!2sINTAN%20EXPRESS%20LAUNDRY%2C%20LAUNDRY%20TERDEKAT%2C%20LAUNDRY%20FULL%20SERVICE%2C%20JASA%20SETRIKA%20UAP!5e0!3m2!1sen!2sid!4v1783173591360!5m2!1sen!2sid',
  
  currency: 'IDR',
} as const

export type SiteConfig = typeof siteConfig