import { Rider, RidersWithNation } from "@/lib/db/riders";
import { Settings } from "./types";
import { Locale, translations } from "@/lib/i18n/twitter-image-translations";
import { rankBy } from "@/lib/helpers/rank";
import FlagSpan from "./FlagSpan";

export default function RankingsTableSection({
    rider,
    riderPoints,
    settings,
    locale,
}: Readonly<{
    rider: NonNullable<Rider>,
    riderPoints: RidersWithNation,
    settings: Settings,
    locale: Locale,
}>) {
    const t = translations[locale];

    const rankedRiders = rankBy(riderPoints, "points");

    const riderIndex = rankedRiders.findIndex(rp => rp.id == rider.id);

    const rows = rankedRiders.slice(
        riderIndex - (riderIndex > 2 ? 2 : riderIndex),
        riderIndex + (riderIndex > 2 ? 2 : 4 - riderIndex)
    );

    return (
        <div className="mt-2">
            <p className="font-semibold">{settings.showActiveRankingTable ? t.twitterCard.placementActive : t.twitterCard.alltimePlacement}</p>
            <table className="w-full text-left bg-white text-sm">
                <thead className="border-b border-gray-300">
                    <tr>
                        <th className="pr-1">{t.tableColumns.no}</th>
                        <th className="pr-1">{t.tableColumns.rider}</th>
                        <th className="pr-1">{t.tableColumns.year}</th>
                        <th className="pr-1">{t.tableColumns.points}</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map(rankedRider => (
                        <tr
                            key={rankedRider.id}
                            style={{ backgroundColor: rankedRider.id == rider.id ? settings.colorHex : "" }}
                            className={`border-t border-gray-200 ${rankedRider.id == rider.id ? (settings.whiteText ? "text-white font-semibold" : "font-semibold") : ""}`}
                        >
                            <td className="py-0.5 pr-1">{rankedRider.rank}</td>
                            <td className="py-0.5 pr-1">
                                <FlagSpan code={rankedRider.nations?.code}/>
                                <span className="font-semibold">{rankedRider.last_name.toUpperCase()}</span>
                                {rankedRider.first_name && <span> {rankedRider.first_name}</span>}
                            </td>
                            <td className="py-0.5 pr-1">{rankedRider.year}</td>
                            <td className="py-0.5 pr-1">{rankedRider.points?.toLocaleString(locale)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
