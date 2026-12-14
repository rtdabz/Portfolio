import { FridayTestimonial } from "./FridayTestimonial";
import Link from "next/link";
import { MessagesSquare } from "lucide-react";
export const metadata = { title: "Testimonials" };
export default function TestimonialsPage() {
  return (
    <main className="panel-page" id="main-content" tabIndex={-1}>
      <h1 className="sr-only">Testimonials</h1>
      <section className="tile max-w-xl">
        <MessagesSquare />
        <h2 className="mb-4">Feedback on FRIDAY</h2>
        <FridayTestimonial />
        <div className="actions flex-wrap">
          <Link className="primary" href="/contact">
            Share feedback
          </Link>
          <Link className="!text-text-primary !border-border" href="/journey">
            Explore my journey →
          </Link>
        </div>
      </section>
    </main>
  );
}
