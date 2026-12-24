import type { CreateWorktreeArgs } from '../../../../../shared/worktree/create-types'
import type { PluginTaskCreationRequestFields } from './plugin-task-creation-fields'

// Why integration-only: with the plugin-task and Perforce-copy branches both merged,
// pending-worktree-creation.ts would pass max-lines, so their fields are joined on from here.

export type IntCreationRequestFields = PluginTaskCreationRequestFields & {
  /** "Use worktree" in a Perforce folder project: make the workspace a Perforce copy. */
  perforceCopy?: CreateWorktreeArgs['perforceCopy']
}

export type IntPendingCreationFields = {
  /** A step within the current phase reported by main (a Perforce copy's stages). */
  progressDetail?: string
}
