import React from 'react'
import { NewWorkspaceComposerNameSection } from './NewWorkspaceComposerNameSection'
import { ComposerMemberBaseBranchesSection } from '../branch-selection/ComposerMemberBaseBranchesSection'
import { PerforceCopyComposerOption } from '../../perforce-copies/PerforceCopyComposerOption'

// Why its own module: on integration, starting in an existing workspace hides these fields, and
// hiding each one inside NewWorkspaceComposerCard.tsx would push it past max-lines.

type NewWorkspaceComposerCreateFieldsProps = React.ComponentProps<
  typeof NewWorkspaceComposerNameSection
> & {
  hostId: React.ComponentProps<typeof PerforceCopyComposerOption>['hostId']
  projectId: string | null | undefined
  ephemeralVmRecipeId: string | null | undefined
}

/** Fields only a new workspace has: its name, a Perforce copy and the members' base branches. */
export function NewWorkspaceComposerCreateFields({
  hostId,
  projectId,
  ephemeralVmRecipeId,
  ...props
}: NewWorkspaceComposerCreateFieldsProps): React.JSX.Element {
  return (
    <>
      <NewWorkspaceComposerNameSection {...props} />
      <PerforceCopyComposerOption repoId={props.repoId} hostId={hostId} />
      <ComposerMemberBaseBranchesSection
        key={JSON.stringify([projectId, props.repoId, hostId, ephemeralVmRecipeId])}
        isVm={Boolean(ephemeralVmRecipeId)}
        projectId={projectId}
        repoId={props.repoId}
        executionHostId={hostId}
      />
    </>
  )
}
