import { Rider } from "@/lib/db/riders";
import { Settings } from "./types";
import { Locale, translations } from "@/lib/i18n/twitter-image-translations";
import { Tables } from "@/lib/supabase/database.types";
import { groupResults } from "@/lib/helpers/group-results";
import { sortGroupedResults } from "@/lib/helpers/results";
import { getGroupedResultNameWithCount } from "@/lib/helpers/result-names";

export default function GroupedResults({
    rider,
    settings,
    pointSystem,
    locale,
}: Readonly<{
    rider: NonNullable<Rider>,
    settings: Settings,
    pointSystem: Tables<"point_system">[],
    locale: Locale,
}>) {
    const t = translations[locale];

    const groupedResults = sortGroupedResults(groupResults(rider.results, pointSystem));

    if (settings.sortResultsBy == "isolated") {
        groupedResults.sort((a, b) => b.results[0].points - a.results[0].points)
    }

    return (
        <div className="mt-2">
            <p className="font-semibold">{t.twitterCard.greatestResults}</p>
            <div className="flex flex-col flex-wrap gap-x-8 max-h-16 text-sm">
                {groupedResults.slice(0, 6).map((group, index) => (
                    <p key={index}>
                        {getGroupedResultNameWithCount(group, t)}
                    </p>
                ))}
            </div>
        </div>
    )
}
