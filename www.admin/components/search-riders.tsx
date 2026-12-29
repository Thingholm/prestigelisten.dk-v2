"use client";

import React, { useState } from "react";
import { Tables } from "@/lib/supabase/database.types";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./ui/input-group";
import { Search } from "lucide-react";
import { Card } from "./ui/card";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

export default function SearchRiders({
    riders,
}: Readonly<{
    riders: Tables<"riders">[],
}>) {
    const router = useRouter();
    const [query, setQuery] = useState("");

    const handleClick = (rider: Tables<"riders">) => {
        router.push(`/dashboard/twitter-images/${rider.id}`);
    };

    const normalizedQuery = query.trim().toLowerCase();

    const results = normalizedQuery.length < 2
        ? []
        : riders
            .filter(rider => `${rider.first_name ?? ""} ${rider.last_name}`.toLowerCase().includes(normalizedQuery))
            .sort((a, b) => `${a.last_name} ${a.first_name ?? ""}`.localeCompare(`${b.last_name} ${b.first_name ?? ""}`))
            .slice(0, 10);

    return (
        <div className="flex flex-col gap-2">
            <InputGroup>
                <InputGroupInput
                    placeholder="Søg efter ryttere..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <InputGroupAddon>
                    <Search />
                </InputGroupAddon>
            </InputGroup>
            {normalizedQuery.length >= 2 &&
                <Card className="gap-1 p-3">
                    {results.length == 0 &&
                        <p className="text-sm text-muted-foreground px-2 py-1">Ingen ryttere fundet</p>
                    }
                    {results.map((rider, index) => (
                        <React.Fragment key={rider.id}>
                            <Button
                                variant="ghost"
                                className="justify-start w-full text-left"
                                onClick={() => handleClick(rider)}
                            >
                                {rider.first_name} {rider.last_name}
                            </Button>
                            {index < results.length - 1 && <Separator />}
                        </React.Fragment>
                    ))}
                </Card>
            }
        </div>
    );
}