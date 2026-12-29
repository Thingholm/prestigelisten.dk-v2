import { createClient } from "../supabase/server"
import { QueryData } from "@supabase/supabase-js";
import { Tables } from "../supabase/database.types";

export const getRiders = async () => {
    const supabase = await createClient();
    const { data, error } = await ridersQuery(supabase);

    if (error) { throw error; }

    return data as RidersWithNation;
}

const ridersQuery = (supabase: Awaited<ReturnType<typeof createClient>>) => supabase
    .from("riders")
    .select(`
        *,
        nations (*)
    `)
    .order("points", { ascending: false });

export type RidersWithNation = QueryData<ReturnType<typeof ridersQuery>>;

export const getRiderById = async (id: number) => {
    const supabase = await createClient();
    const { data, error } = await riderQuery(supabase).eq("id", id).maybeSingle();

    if (error) { throw error; }

    return data as Rider;
}

const riderQuery = (supabase: Awaited<ReturnType<typeof createClient>>) => supabase
    .from("riders")
    .select(`
        *,
        results (
            *,
            races (
                *,
                meta_races (
                    *,
                    nations (code)
                )
            )
        ),
        nations (*),
        teams (*),
        rider_seasons (*),
        images (*)
    `);

export type RiderResult = Tables<"results"> & {
    races: Tables<"races"> & {
        meta_races: Tables<"meta_races"> & {
            nations: { code: string } | null;
        };
    };
};

export type Rider = (Tables<"riders"> & {
    results: RiderResult[];
    nations: Tables<"nations"> | null;
    teams: Tables<"teams"> | null;
    rider_seasons: Tables<"rider_seasons">[];
    images: Tables<"images"> | null;
}) | null;