import { Info } from "lucide-react";

/**
 * Visible honesty banner. artiTrackz currently surfaces a small, hand-curated
 * set of reference prices rather than a live market feed. This component makes
 * that explicit to users so they never mistake curated estimates for live data.
 *
 * When a real pricing provider is wired up, this banner should be removed or
 * rewritten to describe the live source instead.
 */
export function PricingDisclaimer({ pricedCount }: { pricedCount: number }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
      <div className="flex items-start gap-4 rounded-2xl border border-primary/20 bg-primary/[0.03] p-6 shadow-sm shadow-primary/5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
          <Info className="size-5 text-primary" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-primary/80 mb-1 font-display">Intelligence Integrity</p>
          <p className="text-sm leading-relaxed text-muted-foreground/80">
            Market analytics shown across ArtiTrackz are an <span className="font-bold text-foreground">editorial reference</span> for {pricedCount} flagship skins — not a live market feed. We avoid faking data for the ~3,000 indexed items to ensure platform-wide accuracy.
          </p>
        </div>
      </div>
    </section>
  );
}
