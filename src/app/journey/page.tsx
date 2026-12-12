import Link from "next/link";
import { JourneyCarousel } from "@/components/sections/Experience/JourneyCarousel";
import { LearningJourney } from "@/components/sections/Experience/LearningJourney";
import { JOURNEY_MILESTONES } from "@/data/experience";
import { LEARNING_JOURNEY } from "@/data/learning-journey";
export const metadata = { title: "Journey" };
export default function JourneyPage() {
  return (
    <main className="panel-page" id="main-content" tabIndex={-1}>
      <h1 className="sr-only">Journey</h1>
      <JourneyCarousel milestones={JOURNEY_MILESTONES} />
      <div className="mt-6">
        <LearningJourney data={LEARNING_JOURNEY} />
      </div>
      <Link
        className="mt-6 inline-block text-accent-secondary"
        href="/credentials"
      >
        Education and capstone defense →
      </Link>
    </main>
  );
}
