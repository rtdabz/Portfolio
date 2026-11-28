import { connection, NextResponse } from "next/server";
import { getGitHubActivity } from "@/lib/github/service";

export async function GET() {
  await connection();

  const payload = await getGitHubActivity();

  const cacheHeader =
    payload.status === "ok" || payload.status === "partial"
      ? "public, max-age=300, s-maxage=900, stale-while-revalidate=1800"
      : "no-store";

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": cacheHeader,
    },
  });
}
