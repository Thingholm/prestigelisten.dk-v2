import { Rider, RidersWithNation } from "@/lib/db/riders";
import { Settings } from "../types";
import { Locale, translations } from "@/lib/i18n/twitter-image-translations";
import { rankBy } from "@/lib/helpers/rank";
import FlagSpan from "../FlagSpan";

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

    const start = Math.max(0, riderIndex - 2);
    const rows = rankedRiders.slice(start, start + 5);

    return (
        <div className="mt-4">
            <p className="font-semibold text-3xl mb-2">{settings.showActiveRankingTable ? t.twitterCard.placementActive : t.twitterCard.alltimePlacement}</p>
            <table className="w-full text-left bg-white text-2xl">
                <thead className="border-b-2 border-gray-300">
                    <tr>
                        <th className="pr-2 pb-1">{t.tableColumns.no}</th>
                        <th className="pr-2 pb-1">{t.tableColumns.rider}</th>
                        <th className="pr-2 pb-1">{t.tableColumns.year}</th>
                        <th className="pr-2 pb-1">{t.tableColumns.points}</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map(rankedRider => (
                        <tr
                            key={rankedRider.id}
                            style={{ backgroundColor: rankedRider.id == rider.id ? settings.colorHex : "" }}
                            className={`border-t border-gray-200 ${rankedRider.id == rider.id ? (settings.whiteText ? "text-white font-semibold" : "font-semibold") : ""}`}
                        >
                            <td className="py-2 pr-2">{rankedRider.rank}</td>
                            <td className="py-2 pr-2">
                                <FlagSpan code={rankedRider.nations?.code} className="text-xl"/>
                                <span className="font-semibold">{rankedRider.last_name.toUpperCase()}</span>
                                {rankedRider.first_name && <span> {rankedRider.first_name}</span>}
                            </td>
                            <td className="py-2 pr-2">{rankedRider.year}</td>
                            <td className="py-2 pr-2">{rankedRider.points?.toLocaleString(locale)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
