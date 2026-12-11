import { Wifi, Waypoints, Shield, Users } from "lucide-react";

const REASONS = [
  { icon: Wifi, title: "100% Fibre" },
  { icon: Waypoints, title: "Trusted Local Provider" },
  { icon: Shield, title: "Support That Cares" },
  { icon: Users, title: "Connecting Zimbabwe" },
];

function ReasonItem({ icon: Icon, title }) {
  return (
    <li className="flex items-center gap-3 py-2 sm:px-4 lg:border-l lg:border-line lg:first:border-l-0 lg:first:pl-0">
      <Icon className="h-8 w-8 shrink-0 text-loop" strokeWidth={1.8} aria-hidden="true" />
      <h3 className="font-heading text-base font-bold leading-snug text-signal sm:text-lg">{title}</h3>
    </li>
  );
}

export default function WhyChooseFibrehood() {
  return (
    <section className="bg-paper py-5 sm:py-6">
      <div className="container-lattice grid gap-5 border-y border-line py-6 lg:grid-cols-[15rem_1fr] lg:items-center">
        <h2 className="max-w-[14rem] font-heading text-2xl font-bold leading-tight tracking-tight text-signal sm:text-3xl">Why choose Fibrehood?</h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-4 lg:gap-0">
          {REASONS.map((item) => <ReasonItem key={item.title} {...item} />)}
        </ul>
      </div>
    </section>
  );
}
