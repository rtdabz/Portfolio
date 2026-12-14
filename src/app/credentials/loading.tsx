import { educationSummary } from "./content";
import {
  PageSkeleton,
  Skeleton,
  SkeletonLine as Line,
} from "@/components/ui/Skeleton";
import { ABOUT_CONTENT } from "@/data/about";
import { automotiveCredential, RESUME_DATA } from "@/data/resume";

export default function CredentialsSkeleton() {
  return (
    <PageSkeleton label="credentials">
      <div className="grid gap-6 lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_auto] lg:gap-x-16 xl:gap-x-24">
        <div className="space-y-3 lg:col-start-2 lg:self-end">
          <Skeleton className="h-6 w-28" />
          <h2 className="text-[1.875rem] font-semibold leading-[1.16] tracking-tight lg:text-[2.125rem] xl:text-[2.75rem]">
            <Line>My education</Line>
          </h2>
        </div>
        <div className="skeleton flex aspect-square w-full max-w-lg flex-col justify-end gap-1 rounded-3xl p-6 sm:aspect-[6/5] sm:p-8 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:min-h-[26rem] xl:min-h-[31rem]">
          <div className="h-4 w-24 rounded bg-bg" />
          <div className="h-7 w-56 max-w-full rounded bg-bg" />
        </div>
        <div className="max-w-[66ch] space-y-5 lg:col-start-2 lg:self-start">
          <p className="leading-[1.75] sm:text-[1.0625rem]">
            <Line>{educationSummary}</Line>
          </p>
          <div className="space-y-3 pt-1">
            {ABOUT_CONTENT.education.map((school) => (
              <div key={school.institution} className="flex items-center gap-3.5 rounded-2xl border border-border p-4 sm:gap-4 sm:p-5">
                <Skeleton className="size-10 shrink-0 rounded-xl" />
                <div className="space-y-1">
                  <h3 className="font-semibold sm:text-[1.0625rem]">
                    <Line>{school.institution}</Line>
                  </h3>
                  <p className="text-sm font-medium">
                    <Line>{school.program}</Line>
                  </p>
                  <p className="text-xs"><Line>{school.period}</Line></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="tile mt-6">
        <h2>
          <Line>Academic involvement · {RESUME_DATA.education.period}</Line>
        </h2>
        <p>
          <Line>{RESUME_DATA.involvement}</Line>
        </p>
        <Skeleton className="mt-4 h-5 w-28" />
      </div>
      <div className="tile mt-6">
        <h2><Line>{automotiveCredential.title}</Line></h2>
        <p><Line>{automotiveCredential.details}</Line></p>
      </div>
    </PageSkeleton>
  );
}
