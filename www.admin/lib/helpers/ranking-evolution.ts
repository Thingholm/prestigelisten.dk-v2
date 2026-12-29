import { Tables } from "@/lib/supabase/database.types";
import { ResultWithRaceDate } from "@/lib/db/results";
import { RidersWithNation } from "@/lib/db/riders";
import { GroupedByKey, groupResultsByKey } from "./group-results";
import { rankBy, Ranked } from "./rank";

export type RankingEvolution = {
    results: GroupedByKey<ResultWithRaceDate & {
        points: number;
    }, number>[];
    rankings: Ranked<RidersWithNation[number]>[];
    prevRankings: Ranked<RidersWithNation[number]>[] | null;
    key: string | undefined;
    points: number;
}

export function calculateRankingEvolutionForRider(results: ResultWithRaceDate[], riderPoints: RidersWithNation, pointSystem: Tables<"point_system">[], riderId: number): RankingEvolution | null {
    const groupedResultsByDate = groupResultsByKey(results, pointSystem, r => r.race_dates?.date ?? "other").sort((a, b) => Date.parse(b.key ?? "") - Date.parse(a.key ?? ""));

    let prevRankings = rankBy(riderPoints, "points");

    for (const group of groupedResultsByDate) {
        const groupedByRider = groupResultsByKey(group.results, pointSystem, r => r.rider_id);
        const newRankings = prevRankings;

        prevRankings = rankBy(prevRankings.map(rp => ({
            ...rp,
            points: rp.points - (groupedByRider.find(riderGroup => riderGroup.key == rp.id)?.points ?? 0)
        })), "points");

        if (groupedByRider.some(riderGroup => riderGroup.key == riderId)) {
            return {
                ...group,
                results: groupedByRider.sort((a, b) => b.points - a.points),
                rankings: newRankings,
                prevRankings: prevRankings
            }
        }
    }

    return null;
}
