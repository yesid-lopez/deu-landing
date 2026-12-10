import Image from "next/image";
import Link from "next/link";

import { navLinks, site } from "@/lib/site";

const linkClass = "text-sm text-white/50 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0b0b0b] text-white">
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        style={{
          background:
            "radial-gradient(circle at 50% 20%, rgba(155,212,224,0.2) 0%, rgba(11,11,11,0) 60%)",
        }}
      />

      <div className="relative z-20 mx-auto max-w-7xl px-6 pt-14 md:px-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="mb-5 flex items-center gap-2.5">
              <Image src={site.logo} alt="DEU app icon" width={32} height={32} className="h-8 w-8 rounded-xl" />
              <span className="font-display text-lg font-extrabold">DEU</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-white/50">
              The study app for the Einbürgerungstest and the Leben in
              Deutschland test 2026: all 310 official questions, mock exams and
              translations.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg font-bold">App</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={`/${link.href}`} className={linkClass}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg font-bold">Download</h4>
            <ul className="space-y-3">
              <li>
                <a href={site.appStoreUrl} target="_blank" rel="noopener noreferrer" data-umami-event="Download App Store" data-umami-event-location="footer" className={linkClass}>
                  DEU for iPhone &amp; iPad
                </a>
              </li>
              <li>
                <a href={site.playStoreUrl} target="_blank" rel="noopener noreferrer" data-umami-event="Download Google Play" data-umami-event-location="footer" className={linkClass}>
                  DEU for Android
                </a>
              </li>
              <li>
                <Link href="/privacy" className={linkClass}>Privacy Policy</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-lg font-bold">Lulo</h4>
            <ul className="space-y-3">
              <li><a href={`mailto:${site.supportEmail}`} className={linkClass}>Support</a></li>
              <li><a href="https://www.luloai.com/about-us" target="_blank" rel="noopener noreferrer" className={linkClass}>About us</a></li>
              <li>
                <a href="https://apps.apple.com/de/app/artikel-der-die-das/id6752939441" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Artikel: Der, Die, Das
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative mt-12 h-24 overflow-hidden sm:h-32 lg:h-44">
          <p className="absolute bottom-[-0.75rem] select-none font-display text-[3.5rem] font-extrabold leading-none tracking-tighter text-white/[0.07] sm:bottom-[-1rem] sm:text-[5rem] lg:bottom-[-2.5rem] lg:text-[11rem]">
            Bestanden!
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-5 sm:flex-row">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} {site.company}. Not affiliated with the BAMF.
          </p>
          <div className="flex items-center gap-2 text-sm font-bold">
            <span className="text-sky">Leben</span>
            <span className="text-sun">in</span>
            <span className="text-lime">Deutschland</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
