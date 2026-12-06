import type { WorktreeCreationRequest } from '@/lib/workspace/creation/pending-worktree-creation'
import type { ExecutionHostId } from '../../../../../shared/execution-host/execution-host'
import { resolvePerforceCopyComposerChoice } from '@/components/perforce-copies/perforce-copy-composer-choice'

// Why its own module: on integration, the plugin-task and Perforce-copy additions together would
// push quick-creation-execution.ts past max-lines.

/** The composer's Perforce copy choice for the host the new workspace runs on. */
export function p4CopyChoice(
  repoId: string,
  runContext: WorktreeCreationRequest['workspaceRunContext'],
  selectedHostId: ExecutionHostId | null | undefined
): ReturnType<typeof resolvePerforceCopyComposerChoice> {
  return resolvePerforceCopyComposerChoice(repoId, runContext?.hostId ?? selectedHostId)
}
