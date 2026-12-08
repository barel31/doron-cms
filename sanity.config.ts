import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {unsplashImageAsset} from 'sanity-plugin-asset-source-unsplash'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'
import {dataset, projectId, SINGLETON_TYPES} from './lib/env'

const SINGLETON_ACTIONS = new Set(['publish', 'discardChanges', 'restore'])

export default defineConfig({
  name: 'default',
  title: 'עו"ד דורון חדד',

  projectId,
  dataset,

  plugins: [structureTool({structure}), unsplashImageAsset(), visionTool({defaultApiVersion: '2025-01-01'})],

  schema: {
    types: schemaTypes,
    // Hide singletons from the "create new document" menu.
    templates: (templates) => templates.filter(({schemaType}) => !SINGLETON_TYPES.has(schemaType)),
  },

  document: {
    // Singletons can only be published, discarded or restored: no delete or duplicate.
    actions: (input, context) =>
      SINGLETON_TYPES.has(context.schemaType)
        ? input.filter(({action}) => action && SINGLETON_ACTIONS.has(action))
        : input,
  },
})
