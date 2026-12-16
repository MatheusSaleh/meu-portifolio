import { profile } from "@/content/shared";
import { getGithubStats } from "@/lib/github";

export async function GET() {
  const { activity, recentCommits } = await getGithubStats(profile.githubUser);
  const available = activity !== null || recentCommits.length > 0;

  return Response.json(
    { activity, recentCommits },
    {
      status: available ? 200 : 503,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": available ? "public, max-age=60, s-maxage=300, stale-while-revalidate=600" : "no-store",
      },
    },
  );
}
