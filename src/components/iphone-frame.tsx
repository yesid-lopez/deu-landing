import { cn } from "@/lib/utils";

/**
 * iPhone 15 Pro–style device frame: titanium edge, black bezel, side buttons,
 * Dynamic Island and a uniform 9:41 status bar. All sizes scale with the
 * frame width (container query units), so it looks right at any size.
 */
export function IPhoneFrame({
  children,
  className,
  screenClassName,
  statusBar = true,
}: {
  children: React.ReactNode;
  className?: string;
  screenClassName?: string;
  statusBar?: boolean;
}) {
  return (
    <div className={cn("relative [container-type:inline-size]", className)}>
      {/* Side buttons */}
      <span aria-hidden="true" className="absolute -left-[0.9cqw] top-[16%] h-[5%] w-[1.3cqw] rounded-l-sm bg-gradient-to-b from-neutral-500 to-neutral-700" />
      <span aria-hidden="true" className="absolute -left-[0.9cqw] top-[24%] h-[8.5%] w-[1.3cqw] rounded-l-sm bg-gradient-to-b from-neutral-500 to-neutral-700" />
      <span aria-hidden="true" className="absolute -left-[0.9cqw] top-[34.5%] h-[8.5%] w-[1.3cqw] rounded-l-sm bg-gradient-to-b from-neutral-500 to-neutral-700" />
      <span aria-hidden="true" className="absolute -right-[0.9cqw] top-[27%] h-[13%] w-[1.3cqw] rounded-r-sm bg-gradient-to-b from-neutral-500 to-neutral-700" />

      {/* Titanium edge */}
      <div className="relative rounded-[16.5cqw] bg-gradient-to-br from-[#8a8a8f] via-[#3a3a3c] to-[#6e6e73] p-[1.1cqw] shadow-[0_40px_80px_-20px_rgba(17,17,17,0.35),0_20px_30px_-15px_rgba(17,17,17,0.25)]">
        {/* Black bezel */}
        <div className="relative rounded-[15.4cqw] bg-black p-[3.2cqw]">
          {/* Screen */}
          <div
            className={cn(
              "relative overflow-hidden rounded-[12.4cqw] bg-paper",
              screenClassName
            )}
          >
            {children}

            {statusBar && <StatusBar />}

            {/* Dynamic Island */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[3.4cqw] z-20 h-[8.4cqw] w-[29cqw] -translate-x-1/2 rounded-full bg-black"
            />

            {/* Glass reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30 bg-[linear-gradient(115deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0)_32%)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-[14cqw] items-center justify-between px-[8.5cqw] pt-[0.6cqw] text-ink"
    >
      <span className="text-[4.6cqw] font-semibold tracking-tight">9:41</span>
      <span className="flex items-center gap-[1.4cqw]">
        {/* Signal */}
        <svg viewBox="0 0 18 12" className="h-[3.4cqw] w-auto fill-current">
          <rect x="0" y="8" width="3" height="4" rx="0.8" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
          <rect x="10" y="3" width="3" height="9" rx="0.8" />
          <rect x="15" y="0" width="3" height="12" rx="0.8" />
        </svg>
        {/* Wi-Fi */}
        <svg viewBox="0 0 16 12" className="h-[3.4cqw] w-auto fill-current">
          <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.2A10.2 10.2 0 0 0 8 .5 10.2 10.2 0 0 0 .8 3.4L2 4.6a8.5 8.5 0 0 1 6-2.4Z" />
          <path d="M8 5.6c1.4 0 2.6.5 3.6 1.4l1.2-1.2A6.8 6.8 0 0 0 8 3.9a6.8 6.8 0 0 0-4.8 1.9L4.4 7c1-.9 2.2-1.4 3.6-1.4Z" />
          <path d="M8 9c.5 0 .9.2 1.2.5L8 11.5 6.8 9.5c.3-.3.7-.5 1.2-.5Z" />
        </svg>
        {/* Battery */}
        <svg viewBox="0 0 27 12" className="h-[3.4cqw] w-auto">
          <rect x="0.5" y="0.5" width="23" height="11" rx="3.2" fill="none" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="2" y="2" width="20" height="8" rx="2" fill="currentColor" />
          <path d="M25 4v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fill="currentColor" fillOpacity="0.45" />
        </svg>
      </span>
    </div>
  );
}
