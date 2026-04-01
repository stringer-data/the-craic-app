"use client";

export function ShareInviteButton({ shareUrl, inviteCode }: { shareUrl: string; inviteCode: string }) {
  async function share() {
    const payload = {
      title: "Join me on Story Wars",
      text: "We're sharing short voice stories each week.",
      url: shareUrl,
    };
    if (navigator.share) {
      try {
        await navigator.share(payload);
      } catch {
        /* dismissed */
      }
    } else {
      await navigator.clipboard.writeText(shareUrl);
      alert("Link copied");
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      className="w-full rounded-xl border border-zinc-700 font-medium py-4 text-zinc-100"
    >
      Share invite ({inviteCode})
    </button>
  );
}
