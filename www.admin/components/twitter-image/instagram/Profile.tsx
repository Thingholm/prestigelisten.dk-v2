import { Rider } from "@/lib/db/riders";
import { Settings } from "../types";
import { Locale, translations } from "@/lib/i18n/twitter-image-translations";
import RiderImage from "./RiderImage";
import FlagSpan from "../FlagSpan";

export default function Profile({
    rider,
    settings,
    locale,
}: Readonly<{
    rider: NonNullable<Rider>,
    settings: Settings,
    locale: Locale,
}>) {
    const t = translations[locale];

    return (
        <div className={`p-10 w-full flex items-center gap-8 font-medium ${settings.whiteText ? "text-white" : ""}`} style={{ backgroundColor: settings.colorHex }}>
            <RiderImage rider={{ ...rider, images: null }} locale={locale}/>
            <div className="flex flex-col justify-between h-[280px] flex-1">
                <div className="flex justify-between items-center text-3xl">
                    <p className="flex items-center">
                        <FlagSpan code={rider.nations?.code} className="text-2xl"/>
                        {rider.nations && t.nations[rider.nations.code]?.name}
                    </p>
                    <p>{rider.year ?? ""}</p>
                </div>
                <p
                    className={`font-bold text-wrap leading-[1.05]`}
                    style={{
                        fontSize: `${settings.textSize * 2}px`,
                    }}
                >
                        {rider.first_name?.toUpperCase()} {rider.last_name?.toUpperCase()}
                </p>
                <p className="font-medium text-wrap text-3xl">{rider.teams?.name ?? ""}</p>
            </div>
        </div>
    )
}
