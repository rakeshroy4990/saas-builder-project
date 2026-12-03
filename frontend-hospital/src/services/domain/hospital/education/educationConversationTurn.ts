export type EducationHistoryFlagMessage = {
  loading?: boolean;
  error?: string;
  content?: string;
};

/**
 * Follow-up chips submit their own question. The composer draft is cleared after the
 * previous send, so an empty draft must not block that click.
 */
export function canSubmitEducationQuestion(input: {
  explicitQuestion?: string;
  draft?: string;
  loading?: boolean;
  readingPrescription?: boolean;
  bypassComposerGate?: boolean;
}): boolean {
  if (input.loading || input.readingPrescription) return false;
  if (input.bypassComposerGate) return true;
  if (String(input.explicitQuestion ?? '').trim()) return true;
  return Boolean(String(input.draft ?? '').trim());
}

/**
 * Keep later turns on the same thread. An omitted flag still attaches history once
 * the session already has a completed message. `false` is an explicit fresh retrieval.
 */
export function resolveIncludeConversationHistory(
  includeHistoryFlag: unknown,
  priorMessages: EducationHistoryFlagMessage[]
): boolean {
  if (includeHistoryFlag === false) return false;
  if (includeHistoryFlag === true) return true;
  return priorMessages.some(
    (message) =>
      !message.loading &&
      !String(message.error ?? '').trim() &&
      String(message.content ?? '').trim().length > 0
  );
}
