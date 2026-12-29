import { getPointSystem } from "@/lib/db/point-system";
import { getResultsThisYear } from "@/lib/db/results";
import { getRiderById, getRiders } from "@/lib/db/riders";
import { calculateRankingEvolutionForRider } from "@/lib/helpers/ranking-evolution";
import { createClient } from "@/lib/supabase/server";
import TwitterImageTool from "@/components/twitter-image/TwitterImageTool";
import { redirect } from "next/navigation";

export default async function Page({
    params,
}: Readonly<{ params: Promise<{ id: number }> }>) {
    const { id } = await params;

    const supabase = await createClient();
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
        redirect("/auth/login");
    }

    const [
        rider,
        results,
        riderPoints,
        pointSystem,
    ] = await Promise.all([
        getRiderById(id),
        getResultsThisYear(),
        getRiders(),
        getPointSystem(),
    ]);

    if (!rider) {
        return <div>Rytter ikke fundet</div>;
    }

    const rankingEvolution = rider.active && rider.results.some(result => result.year == new Date().getFullYear())
        ? calculateRankingEvolutionForRider(results, riderPoints, pointSystem, rider.id)
        : null;

    return (
        <TwitterImageTool
            rider={rider}
            rankingEvolution={rankingEvolution}
            riderPoints={riderPoints}
            pointSystem={pointSystem}
            token={session.access_token}
        />
    );
}
