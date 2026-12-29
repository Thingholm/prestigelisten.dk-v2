import { TwitterImageTranslations } from "@/lib/i18n/twitter-image-translations";

const raceClassesWithRenames = [16, 17, 18, 19, 20, 21, 22, 23, 27];

type MetaRace = {
    id: number;
    name: string;
    nations?: {
        code: string;
    } | null;
}

type GroupedResult = {
    races: {
        meta_races: MetaRace,
        race_class_id: number;
    };
    result_type: number;
    results?: unknown[] | undefined;
    placement: number | null;
    stage?: number | null;
}

export function getSuffix(number: number) {
    if (10 < number && number < 14) return "other";
    const numberString = number.toString();

    const lastChar = numberString.slice(numberString.length - 1, numberString.length);

    if (["1", "2", "3"].includes(lastChar)) return lastChar;

    return "other";
}

function getResultRaceName(race: MetaRace, t: TwitterImageTranslations) {
    if (race.name.includes("mester i enkeltstart") && race.nations) {
        return `${t.nations[race.nations.code]?.adjective ?? race.nations.code} ${t.championITT}`;
    }

    if (race.name.includes("mester") && race.nations) {
        return `${t.nations[race.nations.code]?.adjective ?? race.nations.code} ${t.champion}`;
    }

    const raceIdsForTranslation = [225, 226, 227, 228, 229, 230, 231, 289];

    if (raceIdsForTranslation.includes(race.id)) {
        return t.metaRaces[race.id] ?? race.name;
    }

    return race.name;
}

export function getGroupedResultName(groupedResult: GroupedResult, t: TwitterImageTranslations, showPlacement?: boolean, showStage?: boolean) {
    let resultName = "";

    const resultCount = groupedResult.results?.length ?? 0;

    const isGold = groupedResult.result_type == 12;

    if (isGold) {
        resultName += t.raceClasses[groupedResult.races.race_class_id];
        return resultName;
    }

    const isStageWin = groupedResult.result_type == 7 && showStage;
    const isChampionship = raceClassesWithRenames.includes(groupedResult.races.race_class_id);
    const isPlacement = [2, 3, 4, 102, 103, 104, 105, 106, 107, 108, 109, 110].includes(groupedResult.result_type) && (showPlacement != undefined && showPlacement != false) && groupedResult?.placement != null
    const isNotWin = groupedResult.result_type != 1;
    const isDayInLeadersJersey = 8 <= groupedResult.result_type && groupedResult.result_type <= 11;

    if (isStageWin) {
        resultName += showPlacement ? `${groupedResult.stage}${t.suffixes[getSuffix(groupedResult.stage!)]} ${t.stageInLower} ` : `${resultCount > 1 ? t.stageInLower : t.stageIn} `
    } else if (isPlacement) {
        resultName += `${groupedResult.placement}${t.suffixes[getSuffix(groupedResult.placement!)]} ${t.place} ${isChampionship ? t.at : t.in} `
    } else if (isDayInLeadersJersey) {
        resultName += `${t.resultTypes["99"]} ${t.in} `
    } else if (isNotWin) {
        resultName += t.resultTypes[groupedResult.result_type]

        resultName += isChampionship ? ` ${t.at} ` : ` ${t.in} `
    }

    resultName += getResultRaceName(groupedResult.races.meta_races, t);
    return resultName;
}

export function getGroupedResultNameWithCount(groupedResult: GroupedResult, t: TwitterImageTranslations, showPlacement?: boolean) {
    const resultCount = groupedResult.results?.length ?? 0;

    let resultName = resultCount > 1 ? `${resultCount}x ` : ``

    resultName += getGroupedResultName(groupedResult, t, showPlacement);

    return resultName;
}
