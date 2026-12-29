import { Rider, RidersWithNation } from "@/lib/db/riders";
import { Settings } from "./types";
import { Locale } from "@/lib/i18n/twitter-image-translations";
import { RankingEvolution } from "@/lib/helpers/ranking-evolution";
import { Tables } from "@/lib/supabase/database.types";
import Profile from "./Profile";
import RankingsSectionGeneral from "./RankingsSectionGeneral";
import RankingsSectionWithLatestResult from "./RankingsSectionWithLatestResult";
import RankingsTableSection from "./RankingsTableSection";
import GroupedResults from "./GroupedResults";

export default function TwitterCard({
    rankingEvolution,
    rider,
    settings,
    ref,
    riderPoints,
    pointSystem,
    locale,
}: Readonly<{
    rankingEvolution: RankingEvolution | null,
    rider: NonNullable<Rider>,
    settings: Settings,
    ref: React.RefObject<HTMLDivElement>,
    riderPoints: RidersWithNation,
    pointSystem: Tables<"point_system">[],
    locale: Locale,
}>) {
    return (
        <div className="h-[400px] w-[765px] flex" ref={ref}>
            <Profile rider={rider} settings={settings} locale={locale}/>
            <div className="p-4 w-[533px] h-[400px] flex flex-col justify-between">
                {settings.showLatestResult && rankingEvolution
                    ? <RankingsSectionWithLatestResult
                        rankingEvolution={rankingEvolution}
                        rider={rider}
                        settings={settings}
                        locale={locale}
                    />
                    : <RankingsSectionGeneral
                        riderPoints={riderPoints}
                        rider={rider}
                        settings={settings}
                        locale={locale}
                    />
                }
                <RankingsTableSection
                    rider={rider}
                    riderPoints={settings.showActiveRankingTable
                        ? (settings.showLatestResult && rankingEvolution
                            ? rankingEvolution.rankings.filter(rp => rp.active)
                            : riderPoints.filter(rp => rp.active)
                        )
                        : (settings.showLatestResult && rankingEvolution
                            ? rankingEvolution.rankings
                            : riderPoints
                        )
                    }
                    settings={settings}
                    locale={locale}
                />
                <GroupedResults
                    rider={rider}
                    settings={settings}
                    pointSystem={pointSystem}
                    locale={locale}
                />
            </div>
        </div>
    )
}
