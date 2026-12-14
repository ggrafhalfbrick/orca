import {
  buildQuickCreationRequest as buildPerforceRequest,
  type QuickSubmitOptions
} from './quick-create-perforce-request'

export type { QuickSubmitOptions }

// Why its own module: on integration, the plugin-task and Perforce-copy additions together would
// push quick-creation-execution.ts past max-lines, so both read their submit options here.

/** The quick-create request, with the Perforce copy choices and plugin task the submit carries. */
export function buildQuickCreationRequest(
  input: Omit<
    Parameters<typeof buildPerforceRequest>[0],
    'perforceCopyChoices' | 'linkedPluginTask'
  > & {
    submitOptions: QuickSubmitOptions | undefined
  }
): ReturnType<typeof buildPerforceRequest> {
  const { submitOptions, ...rest } = input
  return buildPerforceRequest({
    ...rest,
    perforceCopyChoices: submitOptions?.perforceCopyChoices,
    linkedPluginTask: submitOptions?.linkedPluginTask
  })
}
