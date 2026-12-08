export const projectId = 'cprr9tyl'
export const dataset = 'production'

/** The one contact info document that already exists in production. */
export const CONTACT_INFO_ID = '376c62e2-4bf0-4ed6-8e63-005af3639a31'

/** Document types that must exist only once and never be created or deleted from the Studio. */
export const SINGLETON_TYPES = new Set(['contactInfo'])

/** Frontend address, used for the "open page" links in the Studio. */
export const SITE_URL = 'https://doron-hadad.vercel.app'
