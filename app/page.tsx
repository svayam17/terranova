import HomePage from "@/components/HomePage";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Imported Flooring & Finishing Materials Sourcing in India | Terra Nova",
  absoluteTitle: true,
  description:
    "Terra Nova sources and imports wood flooring, decking, cladding, carpet, mosaics and marble for hotels and developments in India. 25+ years, 12+ countries.",
  path: "/"
});

export default function Page() {
  return <HomePage />;
}
