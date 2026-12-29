import { getResultTypeSortValue } from "./result-type";

type GroupedResult<T> = {
    points: number;
    result_type: number;
    placement: number | null;
    stage?: number | null;
    races: {
        race_class_id: number;
        meta_races: {
            id: number;
            name: string;
            nations?: { code: string } | null;
        };
    };
    results: T[];
}

export function sortGroupedResults<T>(results: GroupedResult<T>[]) {
    return results.sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;

        if (b.results.length !== a.results.length) return b.results.length - a.results.length;

        const typeDiff = getResultTypeSortValue(a.result_type) - getResultTypeSortValue(b.result_type);
        if (typeDiff !== 0) return typeDiff;

        return a.races.meta_races.name.localeCompare(b.races.meta_races.name);
    });
}
