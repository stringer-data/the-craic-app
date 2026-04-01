/** Single-schedule MVP: compute round windows in UTC (approx. US Eastern per spec cron). */

export function nextRoundWindow(now = new Date()) {
  const promptOpensAt = new Date(now);
  const submissionsCloseAt = new Date(now);
  const revealAt = new Date(now);

  submissionsCloseAt.setUTCDate(submissionsCloseAt.getUTCDate() + 2);
  submissionsCloseAt.setUTCHours(23, 59, 59, 999);

  revealAt.setUTCDate(revealAt.getUTCDate() + 3);
  revealAt.setUTCHours(13, 0, 0, 0);

  return { promptOpensAt, submissionsCloseAt, revealAt };
}

export function storyExpiryForTier(revealAt: Date, tier: string): Date | null {
  if (tier === "plus" || tier === "family") return null;
  const d = new Date(revealAt);
  d.setUTCDate(d.getUTCDate() + 30);
  return d;
}
