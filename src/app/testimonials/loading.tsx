import { FridayTestimonial } from "./FridayTestimonial";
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
        <h2 className="mb-4">
          <Line>Feedback on FRIDAY</Line>
        </h2>
        <FridayTestimonial loading />
        <div className="actions flex-wrap">
          <span className="skeleton">Share feedback</span>
          <span className="skeleton">Explore my journey →</span>
        </div>
      </section>
    </PageSkeleton>
  );
}
