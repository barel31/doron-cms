import {defineCliConfig} from 'sanity/cli'
import {dataset, projectId} from './lib/env'

export default defineCliConfig({
  api: {projectId, dataset},
  studioHost: 'doron',
  deployment: {
    appId: 'ec781e92917d5e8a0834a422',
    autoUpdates: true,
  },
})
