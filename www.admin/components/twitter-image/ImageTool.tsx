"use client";

import { Rider, RidersWithNation } from "@/lib/db/riders";
import { RankingEvolution } from "@/lib/helpers/ranking-evolution";
import React, { useRef, useState } from "react";
import { Tables } from "@/lib/supabase/database.types";
import { Locale } from "@/lib/i18n/twitter-image-translations";
import TwitterCard from "./TwitterCard";
import InstagramCard from "./instagram/InstagramCard";
import Toolbox from "./Toolbox";
import { Button } from "@/components/ui/button";
import handleSnapshot, { ImageFormat } from "@/lib/helpers/snapshot";
import { Settings } from "./types";

export default function ImageTool({
    rankingEvolution,
    rider,
    riderPoints,
    pointSystem,
    token,
}: Readonly<{
    rankingEvolution: RankingEvolution | null,
    rider: NonNullable<Rider>,
    riderPoints: RidersWithNation,
    pointSystem: Tables<"point_system">[],
    token: string,
}>) {
    const ref = useRef<HTMLDivElement>(null);
    const [locale, setLocale] = useState<Locale>("da");
    const [format, setFormat] = useState<ImageFormat>("twitter");

    const slug = `${rider.first_name ?? ""}-${rider.last_name}`
        .toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    const fileName = `${slug}-${format}.png`;

    const [settings, setSettings] = useState<Settings>({
        textSize: 36,
        showAllTimeRanking: true,
        showActiveRanking: rider.active ? true : false,
        showNationsRanking: true,
        showBirthYearRanking: true,
        showActiveRankingTable: rider.active ? true : false,
        colorHex: "#D1D5DB",
        whiteText: false,
        showLatestResult: rankingEvolution != null,
        sortResultsBy: "isolated",
    });

    return (
        <div className="flex flex-col gap-4">
            <div className="flex gap-2">
                <Button variant={locale == "da" ? "default" : "outline"} onClick={() => setLocale("da")}>Dansk</Button>
                <Button variant={locale == "en" ? "default" : "outline"} onClick={() => setLocale("en")}>Engelsk</Button>
            </div>
            <div className="flex gap-2">
                <Button variant={format == "twitter" ? "default" : "outline"} onClick={() => setFormat("twitter")}>X/Twitter</Button>
                <Button variant={format == "instagram" ? "default" : "outline"} onClick={() => setFormat("instagram")}>Instagram</Button>
            </div>
            <div className="flex justify-evenly flex-wrap items-center w-full gap-y-8">
                {format == "twitter"
                    ? <TwitterCard
                        rider={rider}
                        rankingEvolution={rankingEvolution}
                        settings={settings}
                        ref={ref as React.RefObject<HTMLDivElement>}
                        riderPoints={riderPoints}
                        pointSystem={pointSystem}
                        locale={locale}
                    />
                    : <InstagramCard
                        rider={rider}
                        rankingEvolution={rankingEvolution}
                        settings={settings}
                        ref={ref}
                        riderPoints={riderPoints}
                        pointSystem={pointSystem}
                        locale={locale}
                    />
                }
                <div className="flex flex-col gap-y-2">
                    <Toolbox
                        settings={settings}
                        setSettings={setSettings}
                        rider={rider}
                        rankingEvolution={rankingEvolution}
                    />
                    <div className="flex flex-col gap-y-2">
                        <Button onClick={() => handleSnapshot(ref as React.RefObject<HTMLDivElement>, rider.id, false, locale, token, format, fileName)}>Download</Button>
                        {format == "twitter" &&
                            <>
                                <Button onClick={() => handleSnapshot(ref as React.RefObject<HTMLDivElement>, rider.id, true, locale, token, format, fileName)}>Upload</Button>
                                <Button asChild variant="outline">
                                    <a href={`https://ijyqomzpcigbnwjjohrd.supabase.co/storage/v1/object/public/${locale}_twitter-images/${rider.id}.png`} target="_blank" rel="noreferrer">Revalidér billede</a>
                                </Button>
                            </>
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}
