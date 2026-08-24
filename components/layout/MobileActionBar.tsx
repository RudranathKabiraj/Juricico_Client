import Link from "next/link";
import { site } from "@/content/site";
import { Phone } from "@/components/system/icons";

export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[90] grid grid-cols-2 border-t border-line bg-ink/95 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={`tel:${site.phoneHref}`}
        className="flex items-center justify-center gap-2.5 border-r border-line py-4 label-sm text-gold active:bg-soot"
        aria-label={`Call Juridico now at ${site.phoneDisplay}`}
      >
        <Phone className="h-4 w-4" />
        Call Now
      </a>
      <Link
        href="/appointment"
        className="flex items-center justify-center gap-2.5 bg-gold py-4 label-sm font-semibold uppercase tracking-[0.14em] text-ink active:bg-bronze"
      >
        Free Consultation
      </Link>
    </div>
  );
}
