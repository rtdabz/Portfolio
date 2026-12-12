import { feedbackInvitation } from "./content";
import {
  PageSkeleton,
  Skeleton,
  SkeletonLine as Line,
} from "@/components/ui/Skeleton";
export default function TestimonialsSkeleton() {
  return (
    <PageSkeleton label="testimonials">
      <section className="tile max-w-xl">
        <Skeleton className="mb-4 size-6" />
        <h2>
          <Line>Feedback from collaborators</Line>
        </h2>
        <p>
          <Line>{feedbackInvitation}</Line>
        </p>
        <div className="actions flex-wrap">
          <span className="skeleton">Share feedback</span>
          <span className="skeleton">Explore my journey →</span>
        </div>
      </section>
    </PageSkeleton>
  );
}
