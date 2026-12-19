import { Hero, Portrait } from "../components/home/Hero";
import {
  ContactBanner,
  ExperienceAndTools,
  SelectedWork,
  Specialty,
  Stats,
} from "../components/home/HomeSections";

export function Home() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
      <Hero />
      <Portrait />
      <Stats />
      <Specialty />
      <SelectedWork />
      <ExperienceAndTools />
      <ContactBanner />
    </div>
  );
}
