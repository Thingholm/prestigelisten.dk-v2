export type Locale = "da" | "en";

export type TwitterImageTranslations = {
    nations: Record<string, { name: string; adjective: string }>;
    resultTypes: Record<string, string>;
    raceClasses: Record<string, string>;
    metaRaces: Record<string, string>;
    suffixes: Record<string, string>;
    at: string;
    in: string;
    stageIn: string;
    stageInLower: string;
    place: string;
    champion: string;
    championITT: string;
    twitterCard: {
        points: string;
        allTime: string;
        active: string;
        fromYear: string;
        alltimePlacement: string;
        placementActive: string;
        greatestResults: string;
        placementsOnPrestigeList: string;
        and: string;
    };
    tableColumns: {
        no: string;
        rider: string;
        year: string;
        points: string;
    };
};

const resultTypesDa = { "1": "Sejr", "2": "Top 3", "3": "Top 5", "4": "Top 10", "5": "Bjergtrøje", "6": "Pointtrøje", "7": "Etapesejr", "8": "1. dag i førertrøjen", "9": "2. dag i førertrøjen", "10": "3. dag i førertrøjen", "11": "Øvrig dag i førertrøjen", "12": "Guld", "13": "Sølv", "14": "Bronze", "99": "Dag i førertrøjen" };
const resultTypesEn = { "1": "Win", "2": "Top 3", "3": "Top 5", "4": "Top 10", "5": "KOM", "6": "Points GC", "7": "Stage win", "8": "1st day in leader's jersey", "9": "2nd day in leader's jersey", "10": "3rd day in leader's jersey", "11": "Additional day in leader's jersey", "12": "Gold", "13": "Silver", "14": "Bronze", "99": "Day in leader's jersey" };

const raceClassesDa = { "16": "Olympisk mester", "17": "Olympisk mester i enkeltstart", "18": "Verdensmester", "19": "Verdensmester i enkeltstart", "20": "Europamester", "21": "Europamester i enkeltstart", "22": "Olympisk mester (amatør)", "23": "Olympisk mester (amatør) i enkeltstart", "27": "Verdensmester (amatør)" };
const raceClassesEn = { "16": "Olympic champion", "17": "Olympic champion in ITT", "18": "World champion", "19": "World champion in ITT", "20": "European champion", "21": "European champion in ITT", "22": "Olympic champion (amateur)", "23": "Olympic champion (amateur) in ITT", "27": "World champion (amateur)" };

const metaRacesDa = { "225": "OL i enkeltstart", "226": "OL 12 timers løb", "227": "VM i linjeløb", "228": "VM i enkeltstart", "229": "EM i linjeløb", "230": "EM i enkeltstart", "231": "OL i linjeløb", "289": "VM (amatør)" };
const metaRacesEn = { "225": "Olympic championships in ITT", "226": "Olympic 12-hour race", "227": "World championships", "228": "World championships in ITT", "229": "European championships", "230": "European championships in ITT", "231": "Olympic championships", "289": "World championships (amateur)" };

const nationsDa = { "dz": { "name": "Algeriet", "adjective": "Algerisk" }, "ar": { "name": "Argentina", "adjective": "Argentinsk" }, "au": { "name": "Australien", "adjective": "Australisk" }, "bh": { "name": "Bahrain", "adjective": "Bahrainsk" }, "by": { "name": "Belarus", "adjective": "Belarusisk" }, "be": { "name": "Belgien", "adjective": "Belgisk" }, "br": { "name": "Brasilien", "adjective": "Brasiliansk" }, "bg": { "name": "Bulgarien", "adjective": "Bulgarsk" }, "ca": { "name": "Canada", "adjective": "Canadisk" }, "co": { "name": "Colombia", "adjective": "Colombiansk" }, "cr": { "name": "Costa Rica", "adjective": "Costa Ricansk" }, "dk": { "name": "Danmark", "adjective": "Dansk" }, "ec": { "name": "Ecuador", "adjective": "Ecuadoriansk" }, "er": { "name": "Eritrea", "adjective": "Eritreansk" }, "ee": { "name": "Estland", "adjective": "Estisk" }, "ph": { "name": "Filipinerne", "adjective": "Filipinsk" }, "fi": { "name": "Finland", "adjective": "Finlandsk" }, "fr": { "name": "Frankrig", "adjective": "Fransk" }, "de": { "name": "Tyskland", "adjective": "Tysk" }, "gr": { "name": "Grækenland", "adjective": "Græsk" }, "ie": { "name": "Irland", "adjective": "Irsk" }, "il": { "name": "Israel", "adjective": "Israelisk" }, "it": { "name": "Italien", "adjective": "Italiensk" }, "jp": { "name": "Japan", "adjective": "Japansk" }, "kz": { "name": "Kasakhstan", "adjective": "Kasakhisk" }, "kr": { "name": "Korea", "adjective": "Koreansk" }, "cn": { "name": "Kina", "adjective": "Kinesisk" }, "hr": { "name": "Kroatien", "adjective": "Kroatisk" }, "lv": { "name": "Letland", "adjective": "Lettisk" }, "lu": { "name": "Luxembourg", "adjective": "Luxemburgsk" }, "lt": { "name": "Litauen", "adjective": "Litauisk" }, "mx": { "name": "Mexico", "adjective": "Mexicansk" }, "md": { "name": "Moldova", "adjective": "Moldovsk" }, "nl": { "name": "Nederlandene", "adjective": "Nederlandsk" }, "nz": { "name": "New Zealand", "adjective": "New Zealandsk" }, "no": { "name": "Norge", "adjective": "Norsk" }, "at": { "name": "Østrig", "adjective": "Østrigsk" }, "dd": { "name": "Østtyskland", "adjective": "Østtysk" }, "pl": { "name": "Polen", "adjective": "Polsk" }, "pt": { "name": "Portugal", "adjective": "Portugisisk" }, "ru": { "name": "Rusland", "adjective": "Russisk" }, "ch": { "name": "Schweiz", "adjective": "Schweizisk" }, "se": { "name": "Sverige", "adjective": "Svensk" }, "es": { "name": "Spanien", "adjective": "Spansk" }, "sk": { "name": "Slovakiet", "adjective": "Slovakisk" }, "si": { "name": "Slovenien", "adjective": "Slovenisk" }, "su": { "name": "Sovjetunionen", "adjective": "Sovjetisk" }, "gb": { "name": "Storbritannien", "adjective": "Britisk" }, "cz": { "name": "Tjekkiet", "adjective": "Tjekkisk" }, "ae": { "name": "UAE", "adjective": "Emiratisk" }, "tr": { "name": "Tyrkiet", "adjective": "Tyrkisk" }, "ua": { "name": "Ukraine", "adjective": "Ukrainsk" }, "us": { "name": "USA", "adjective": "Amerikansk" }, "hu": { "name": "Ungarn", "adjective": "Ungarsk" }, "ve": { "name": "Venezuela", "adjective": "Venezuelansk" }, "uz": { "name": "Usbekistan", "adjective": "Usbekisk" }, "uy": { "name": "Uruguay", "adjective": "Uruguayansk" }, "za": { "name": "Sydafrika", "adjective": "Sydafrikansk" }, "mc": { "name": "Monaco", "adjective": "Monegaskisk" } };
const nationsEn = { "dz": { "name": "Algeria", "adjective": "Algerian" }, "ar": { "name": "Argentina", "adjective": "Argentine" }, "au": { "name": "Australia", "adjective": "Australian" }, "bh": { "name": "Bahrain", "adjective": "Bahraini" }, "by": { "name": "Belarus", "adjective": "Belarusian" }, "be": { "name": "Belgium", "adjective": "Belgian" }, "br": { "name": "Brazil", "adjective": "Brazilian" }, "bg": { "name": "Bulgaria", "adjective": "Bulgarian" }, "ca": { "name": "Canada", "adjective": "Canadian" }, "co": { "name": "Colombia", "adjective": "Colombian" }, "cr": { "name": "Costa Rica", "adjective": "Costa Rican" }, "dk": { "name": "Denmark", "adjective": "Danish" }, "ec": { "name": "Ecuador", "adjective": "Ecuadorian" }, "er": { "name": "Eritrea", "adjective": "Eritrean" }, "ee": { "name": "Estonia", "adjective": "Estonian" }, "ph": { "name": "Philippines", "adjective": "Filipino" }, "fi": { "name": "Finland", "adjective": "Finnish" }, "fr": { "name": "France", "adjective": "French" }, "de": { "name": "Germany", "adjective": "German" }, "gr": { "name": "Greece", "adjective": "Greek" }, "ie": { "name": "Ireland", "adjective": "Irish" }, "il": { "name": "Israel", "adjective": "Israeli" }, "it": { "name": "Italy", "adjective": "Italian" }, "jp": { "name": "Japan", "adjective": "Japanese" }, "kz": { "name": "Kazakhstan", "adjective": "Kazakh" }, "kr": { "name": "Korea", "adjective": "Korean" }, "cn": { "name": "China", "adjective": "Chinese" }, "hr": { "name": "Croatia", "adjective": "Croatian" }, "lv": { "name": "Latvia", "adjective": "Latvian" }, "lu": { "name": "Luxembourg", "adjective": "Luxembourgish" }, "lt": { "name": "Lithuania", "adjective": "Lithuanian" }, "mx": { "name": "Mexico", "adjective": "Mexican" }, "md": { "name": "Moldova", "adjective": "Moldovan" }, "nl": { "name": "Netherlands", "adjective": "Dutch" }, "nz": { "name": "New Zealand", "adjective": "New Zealand" }, "no": { "name": "Norway", "adjective": "Norwegian" }, "at": { "name": "Austria", "adjective": "Austrian" }, "dd": { "name": "East Germany", "adjective": "East German" }, "pl": { "name": "Poland", "adjective": "Polish" }, "pt": { "name": "Portugal", "adjective": "Portuguese" }, "ru": { "name": "Russia", "adjective": "Russian" }, "ch": { "name": "Switzerland", "adjective": "Swiss" }, "se": { "name": "Sweden", "adjective": "Swedish" }, "es": { "name": "Spain", "adjective": "Spanish" }, "sk": { "name": "Slovakia", "adjective": "Slovak" }, "si": { "name": "Slovenia", "adjective": "Slovenian" }, "su": { "name": "Soviet Union", "adjective": "Soviet" }, "gb": { "name": "Great Britain", "adjective": "British" }, "cz": { "name": "Czech Republic", "adjective": "Czech" }, "ae": { "name": "UAE", "adjective": "Emirati" }, "tr": { "name": "Turkey", "adjective": "Turkish" }, "ua": { "name": "Ukraine", "adjective": "Ukrainian" }, "us": { "name": "USA", "adjective": "American" }, "hu": { "name": "Hungary", "adjective": "Hungarian" }, "ve": { "name": "Venezuela", "adjective": "Venezuelan" }, "uz": { "name": "Uzbekistan", "adjective": "Uzbekistani" }, "uy": { "name": "Uruguay", "adjective": "Uruguayan" }, "za": { "name": "South Africa", "adjective": "South African" }, "mc": { "name": "Monaco", "adjective": "Monégasque" } };

export const translations: Record<Locale, TwitterImageTranslations> = {
    da: {
        nations: nationsDa,
        resultTypes: resultTypesDa,
        raceClasses: raceClassesDa,
        metaRaces: metaRacesDa,
        suffixes: { "1": ".", "2": ".", "3": ".", other: "." },
        at: "til",
        in: "i",
        stageIn: "Etape i",
        stageInLower: "etape i",
        place: "plads",
        champion: "mester",
        championITT: "mester i enkeltstart",
        twitterCard: {
            points: "Point",
            allTime: "All time",
            active: "Aktive",
            fromYear: "Født i {year}",
            alltimePlacement: "All time-placering",
            placementActive: "Placering blandt aktive ryttere",
            greatestResults: "Største resultater",
            placementsOnPrestigeList: "Placeringer på Prestigelisten",
            and: "og",
        },
        tableColumns: { no: "Nr.", rider: "Rytter", year: "Årgang", points: "Point" },
    },
    en: {
        nations: nationsEn,
        resultTypes: resultTypesEn,
        raceClasses: raceClassesEn,
        metaRaces: metaRacesEn,
        suffixes: { "1": "st", "2": "nd", "3": "rd", other: "th" },
        at: "at",
        in: "in",
        stageIn: "Stage in",
        stageInLower: "stage in",
        place: "place",
        champion: "champion",
        championITT: "champion in ITT",
        twitterCard: {
            points: "Points",
            allTime: "All time",
            active: "Active",
            fromYear: "Born in {year}",
            alltimePlacement: "All time ranking",
            placementActive: "Ranking (active riders)",
            greatestResults: "Top results",
            placementsOnPrestigeList: "Placements on Prestigelisten",
            and: "and",
        },
        tableColumns: { no: "No.", rider: "Rider", year: "Born", points: "Points" },
    },
};
