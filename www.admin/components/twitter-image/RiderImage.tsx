"use client";

import Image from "next/image";
import { useState } from "react";
import { Locale } from "@/lib/i18n/twitter-image-translations";

type Rider = {
    id: number;
    first_name: string | null;
    last_name: string;
    images: { credit: string | null; credit_url: string | null } | null;
}

const sourceLabel: Record<Locale, string> = { da: "Kilde", en: "Source" };

export default function RiderImage({
    rider,
    locale,
    className
}: Readonly<{
    rider: Rider,
    locale: Locale,
    className?: string
}>) {
    const [imgSrc, setImgSrc] = useState(`https://ijyqomzpcigbnwjjohrd.supabase.co/storage/v1/object/public/rider_portraits//${rider.id}.jpg`);

    return (
        <div className={`${className}`}>
            <Image
                src={imgSrc}
                onError={() => setImgSrc(`https://ijyqomzpcigbnwjjohrd.supabase.co/storage/v1/object/public/rider_portraits//nopicture.jpg`)}
                width={200}
                height={200}
                alt={`${rider.first_name} ${rider.last_name} portræt`}
                className="rounded-2xl aspect-square"
                style={!className ? { height: 200, width: 200 } : {}}
            />
            {rider.images &&
                <p className="text-sm text-gray-500 mt-1">
                    <span>{sourceLabel[locale]}: </span>
                    {rider.images.credit_url
                        ? <a href={rider.images.credit_url} target="_blank" rel="noreferrer">{rider.images.credit}</a>
                        : <span>{rider.images.credit}</span>
                    }
                </p>
            }
        </div>
    )
}
