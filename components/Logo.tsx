import Link from "next/link";
import { site } from "@/data/site";

/** Shows the supplied logo file when set in site.ts; until then the name is set in plain type (not a redrawn logo). */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex min-h-11 flex-col justify-center ${className}`} aria-label={`${site.name}, ${site.endorsement}, home`}>
      {site.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={site.logo} alt="" className="h-10 w-auto" />
      ) : (
        <>
          <span className="font-display text-[1.45rem] leading-none whitespace-nowrap">{site.name}</span>
          <span className="mt-1 text-[0.8125rem] leading-none whitespace-nowrap">{site.endorsement}</span>
        </>
      )}
    </Link>
  );
}
