import { Rider } from "@/lib/db/riders";
import { Settings } from "../types";
import { RankingEvolution } from "@/lib/helpers/ranking-evolution";
import { Locale, translations } from "@/lib/i18n/twitter-image-translations";
import { rankBy } from "@/lib/helpers/rank";
import RankDisplay from "./RankDisplay";
import { getGroupedResultName } from "@/lib/helpers/result-names";

export default function RankingsSectionWithLatestResult({
    rankingEvolution,
    rider,
    settings,
    locale,
}: Readonly<{
    rankingEvolution: RankingEvolution,
    rider: NonNullable<Rider>,
    settings: Settings,
    locale: Locale,
}>) {
    const t = translations[locale];

    const alltimeRank = rankingEvolution.rankings.find(r => r.id == rider.id)?.rank;
    const oldAlltimeRank = rankingEvolution.prevRankings?.find(r => r.id == rider.id)?.rank;
    const activeRank = rankBy(rankingEvolution.rankings.filter(r => r.active), "points").find(r => r.id == rider.id)?.rank;
    const oldActiveRank = rankingEvolution.prevRankings && rankBy(rankingEvolution.prevRankings.filter(r => r.active), "points").find(r => r.id == rider.id)?.rank;
    const nationRank = rankingEvolution.prevRankings && rankBy(rankingEvolution.rankings.filter(r => r.nation_id == rider.nation_id), "points").find(r => r.id == rider.id)?.rank;
    const oldNationRank = rankingEvolution.prevRankings && rankBy(rankingEvolution.prevRankings.filter(r => r.nation_id == rider.nation_id), "points").find(r => r.id == rider.id)?.rank;
    const yearRank = rankingEvolution.prevRankings && rankBy(rankingEvolution.rankings.filter(r => r.year == rider.year), "points").find(r => r.id == rider.id)?.rank;
    const oldYearRank = rankingEvolution.prevRankings && rankBy(rankingEvolution.prevRankings.filter(r => r.year == rider.year), "points").find(r => r.id == rider.id)?.rank;

    const latestResultGroup = rankingEvolution.results.find(r => r.key == rider.id);

    return (
        <div>
            <div className="flex justify-between items-center">
                <p className="text-4xl font-semibold text-pretty">
                    {latestResultGroup?.results
                        .sort((a, b) => b.points - a.points)
                        .map((result, resultIndex) => (
                            <span key={resultIndex}>
                                {resultIndex > 0
                                    ? (resultIndex == latestResultGroup.results.length - 1
                                        ? ` ${t.twitterCard.and} `
                                        : ", ")
                                    : ""
                                }
                                <span>{getGroupedResultName(result, t, true)}</span>
                            </span>
                        ))
                    }
                </p>
                <p className="text-nowrap pl-4 lowercase text-3xl">{latestResultGroup?.points} {t.twitterCard.points}</p>
            </div>
            <div className="flex justify-between gap-6 mt-5">
                {settings.showAllTimeRanking && alltimeRank &&
                    <RankDisplay
                        rank={alltimeRank}
                        oldRank={oldAlltimeRank}
                        title={t.twitterCard.allTime}
                    />
                }
                {settings.showActiveRanking && activeRank &&
                    <RankDisplay
                        rank={activeRank}
                        oldRank={oldActiveRank}
                        title={t.twitterCard.active}
                    />
                }
                {settings.showNationsRanking && nationRank && rider.nations &&
                    <RankDisplay
                        rank={nationRank}
                        oldRank={oldNationRank}
                        title={t.nations[rider.nations.code]?.name}
                    />
                }
                {settings.showBirthYearRanking && yearRank && rider.year &&
                    <RankDisplay
                        rank={yearRank}
                        oldRank={oldYearRank}
                        title={t.twitterCard.fromYear.replace("{year}", String(rider.year))}
                    />
                }
            </div>
        </div>
    )
}
