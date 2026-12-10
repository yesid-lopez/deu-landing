import Image from "next/image";

import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

const badges = {
  dark: {
    apple: "/images/appstore/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg",
    google: "/images/playstore/google-play-badge-blk.svg",
  },
  light: {
    apple: "/images/appstore/Download_on_the_App_Store_Badge_US-UK_RGB_wht_092917.svg",
    google: "/images/playstore/google-play-badge-wht.svg",
  },
};

export function StoreBadges({
  tone = "dark",
  location,
  className,
}: {
  tone?: "dark" | "light";
  /** Used in the Umami event name so we can see which CTA converts. */
  location: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-4", className)}>
      <a
        href={site.appStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-umami-event="Download App Store"
        data-umami-event-location={location}
        className="inline-block transition-transform duration-300 hover:scale-[1.03] active:scale-[0.97]"
      >
        <Image
          src={badges[tone].apple}
          alt="Download DEU on the App Store"
          width={180}
          height={60}
          className="h-[52px] w-auto"
        />
      </a>
      <a
        href={site.playStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-umami-event="Download Google Play"
        data-umami-event-location={location}
        className="inline-block transition-transform duration-300 hover:scale-[1.03] active:scale-[0.97]"
      >
        <Image
          src={badges[tone].google}
          alt="Get DEU on Google Play"
          width={180}
          height={53}
          className="h-[52px] w-auto"
        />
      </a>
    </div>
  );
}
