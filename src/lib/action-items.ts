const normalizeActionItem = (actionItem: string) =>
  actionItem.replace(/\s+/g, " ").trim();

export const serializeActionItems = (actionItems: readonly string[]): string =>
  actionItems.map(normalizeActionItem).filter(Boolean).join("\n");

export const deserializeActionItems = (
  actionItems: string | null | undefined,
): string[] => {
  if (!actionItems) {
    return [];
  }

  return actionItems
    .split(/\r?\n/)
    .map(normalizeActionItem)
    .filter(Boolean);
};
