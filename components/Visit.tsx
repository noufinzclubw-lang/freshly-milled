"use client";
import { useEffect, useState } from "react";
import { directionsUrl, site } from "@/data/site";

export function OpenStatus() {
  const [s, setS] = useState<string | null>(null);
  useEffect(() => {
    const run = () => {
      const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
      const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), h = +p.hour + +p.minute / 60;
      const works = (d: number) => (site.hours.openDays as readonly number[]).includes(d % 7);
      if (works(day) && h >= site.hours.open && h < site.hours.close) return setS("Open now, until 8 PM");
      if (works(day) && h < site.hours.open) return setS("Closed now, opens today at 9 AM");
      setS(`Closed now, opens ${works(day + 1) ? "tomorrow" : "Monday"} at 9 AM`);
    };
    run();
    const t = setInterval(run, 30000);
    return () => clearInterval(t);
  }, []);
  return <p className="min-h-7 font-semibold" role="status">{s}</p>;
}

export function StoreMap() {
  const [on, setOn] = useState(false);
  const { lat, lng } = site.geo;
  return (
    <div className="relative h-80 overflow-hidden rounded-sm bg-olive-700 bg-cover bg-bottom lg:h-full lg:min-h-[26rem]" style={{ backgroundImage: "url(/img/engraving.svg)" }}>
      {on ? <iframe title="Map to Freshly Milled, Pala" src={`https://www.google.com/maps?q=${lat},${lng}&z=16&output=embed`} className="absolute inset-0 size-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        : <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 text-center text-cream-100"><button type="button" className="btn border-cream-100 bg-cream-100 text-olive-950 hover:bg-cream-200" onClick={() => setOn(true)}>Show the map</button><p className="bg-olive-700 px-2 text-[0.9375rem]">Loads Google Maps</p></div>}
    </div>
  );
}

export function StoreInfo() {
  const a = site.address;
  return (
    <address className="space-y-5 text-lg not-italic">
      <OpenStatus />
      <p>{a.street}, {a.locality},<br />{a.district}, {a.region} {a.postalCode}<br />Plus code: {a.plusCode}</p>
      <p>{site.hours.label}<br />{site.hours.closed}</p>
      <p><a className="underline underline-offset-4" href={`tel:${site.phone.tel}`}>{site.phone.display}</a></p>
      <a href={directionsUrl} target="_blank" rel="noopener" className="btn btn-dark">Get directions</a>
    </address>
  );
}
