import type {SchemaTypeDefinition} from 'sanity'
import {routes} from './documents/routes'
import {contactInfo} from './documents/contactInfo'
import {blockField} from './objects/blockField'
import {youtube} from './objects/youtube'
import {breakTag} from './objects/breakTag'
import {cardItem, children, qAndAItem, secondsImages} from './objects/arrays'

export const schemaTypes: SchemaTypeDefinition[] = [
  // Documents
  routes,
  contactInfo,
  // Objects
  blockField,
  youtube,
  breakTag,
  children,
  secondsImages,
  qAndAItem,
  cardItem,
]
