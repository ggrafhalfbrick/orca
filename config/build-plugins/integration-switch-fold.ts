import { createRequire } from 'node:module'
import { darkBuildDefinesWithFold as foldDarkBuildDefines } from './layout-owner-switch-fold'

export {
  createDarkBuildMarkerPlugin,
  layoutOwnerSwitchFoldPlugins
} from './layout-owner-switch-fold'

// Integration-only (AGENTS.md): upstream's folded dark-build defines plus ORCA_UPDATE_RELEASE_REPO.
const integrationBuildSwitches: { darkBuildDefines: () => Record<string, string> } = createRequire(
  import.meta.url
)('../integration-build-switches.cjs')

export function darkBuildDefinesWithFold(): Record<string, string> {
  return foldDarkBuildDefines(integrationBuildSwitches.darkBuildDefines())
}
