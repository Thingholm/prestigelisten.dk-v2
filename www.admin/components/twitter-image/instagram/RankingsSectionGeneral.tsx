import { Rider, RidersWithNation } from "@/lib/db/riders";
import { Settings } from "../types";
import { Locale, translations } from "@/lib/i18n/twitter-image-translations";
import { rankBy } from "@/lib/helpers/rank";
import RankDisplay from "./RankDisplay";

export default function RankingsSectionGeneral({
    riderPoints,
    rider,
    settings,
    locale,
}: Readonly<{
    riderPoints: RidersWithNation,
    rider: NonNullable<Rider>,
    settings: Settings,
    locale: Locale,
}>) {
    const t = translations[locale];

    const alltimeRank = rankBy(riderPoints, "points").find(r => r.id == rider.id)?.rank;
    const activeRank = rankBy(riderPoints.filter(r => r.active), "points").find(r => r.id == rider.id)?.rank;
    const nationRank = rankBy(riderPoints.filter(r => r.nation_id == rider.nation_id), "points").find(r => r.id == rider.id)?.rank;
    const yearRank = rankBy(riderPoints.filter(r => r.year == rider.year), "points").find(r => r.id == rider.id)?.rank;

    return (
        <div>
            <p className="font-semibold text-3xl">{t.twitterCard.placementsOnPrestigeList}</p>
            <div className="flex justify-between gap-6 mt-4">
                {settings.showAllTimeRanking && alltimeRank && <RankDisplay rank={alltimeRank} title={t.twitterCard.allTime}/>}
                {settings.showActiveRanking && activeRank && <RankDisplay rank={activeRank} title={t.twitterCard.active}/>}
                {settings.showNationsRanking && nationRank && rider.nations && <RankDisplay rank={nationRank} title={t.nations[rider.nations.code]?.name}/>}
                {settings.showBirthYearRanking && yearRank && rider.year && <RankDisplay rank={yearRank} title={t.twitterCard.fromYear.replace("{year}", String(rider.year))}/>}
            </div>
        </div>
    )
}
