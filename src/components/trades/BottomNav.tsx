import { Link } from "@tanstack/react-router";
import { BarChart3, CalendarDays, Plus } from "lucide-react";

const itemClass =
  "flex flex-1 flex-col items-center gap-1 py-2 text-[11px] font-semibold transition-[color,transform] duration-200 ease-out active:scale-95";

function triggerHaptic() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(12);
  }
}

export function BottomNav({ onNewTrade }: { onNewTrade?: () => void }) {
  return (
    <nav className="fixed bottom-[calc(env(safe-area-inset-bottom)+12px)] left-1/2 z-40 w-[calc(100%-32px)] max-w-md -translate-x-1/2 rounded-2xl border border-border/60 bg-card/85 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:w-[calc(100%-48px)] sm:max-w-2xl">
      <div className="flex w-full items-end justify-between gap-2 px-3">
        <Link
          to="/reports"
          onClick={triggerHaptic}
          className={itemClass}
          activeProps={{ className: `${itemClass} text-primary scale-[1.03]` }}
          inactiveProps={{ className: `${itemClass} text-muted-foreground hover:text-foreground` }}
        >
          <BarChart3 className="h-5 w-5" />
          Laporan
        </Link>

        <div className="flex flex-1 justify-center">
          {onNewTrade ? (
            <button
              type="button"
              onClick={() => {
                triggerHaptic();
                onNewTrade();
              }}
              className="group -mt-3 flex flex-col items-center gap-1 text-[11px] font-semibold text-foreground"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-b from-primary to-primary/85 text-primary-foreground shadow-[0_10px_30px_-12px_var(--glow)]">
                <Plus className="h-6 w-6 transition-transform duration-200 group-active:rotate-90" />
              </span>
              Trade baru
            </button>
          ) : (
            <Link
              to="/"
              onClick={triggerHaptic}
              className="-mt-3 flex flex-col items-center gap-1 text-[11px] font-semibold text-foreground"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-b from-primary to-primary/85 text-primary-foreground shadow-[0_10px_30px_-12px_var(--glow)]">
                <Plus className="h-6 w-6" />
              </span>
              Trade baru
            </Link>
          )}
        </div>

        <Link
          to="/economic-calendar"
          onClick={triggerHaptic}
          className={itemClass}
          activeProps={{ className: `${itemClass} text-primary scale-[1.03]` }}
          inactiveProps={{ className: `${itemClass} text-muted-foreground hover:text-foreground` }}
        >
          <CalendarDays className="h-5 w-5" />
          News
        </Link>
      </div>
    </nav>
  );
}
