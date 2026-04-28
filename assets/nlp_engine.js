// Data from data.json
const partyData = {
    "dmk": {
        "name": "Dravida Munnetra Kazhagam",
        "aliases": ["dmk", "rising sun", "kalaignar party", "stalin", "mk stalin", "anna party", "kalaignar"],
        "slogan": "Dravidian Model of Governance",
        "symbol": "Rising Sun",
        "founder": "C. N. Annadurai",
        "current_leader": "M. K. Stalin",
        "cm_candidate": "M. K. Stalin"
    },
    "admk": {
        "name": "All India Anna Dravida Munnetra Kazhagam",
        "aliases": ["admk", "aiadmk", "two leaves", "mgr party", "amma party", "eps", "mgr", "amma", "jaya"],
        "slogan": "Peace, Prosperity, Progress",
        "symbol": "Two Leaves",
        "founder": "M. G. Ramachandran (MGR)",
        "current_leader": "Edappadi K. Palaniswami",
        "cm_candidate": "Edappadi K. Palaniswami"
    },
    "bjp": {
        "name": "Bharatiya Janata Party",
        "aliases": ["bjp", "lotus", "saffron party", "modi party", "modi", "annamalai"],
        "slogan": "Nation First",
        "symbol": "Lotus",
        "founder": "Syama Prasad Mukherjee",
        "current_leader": "Narendra Modi",
        "cm_candidate": "K. Annamalai"
    },
    "ntk": {
        "name": "Naam Tamilar Katchi",
        "aliases": ["ntk", "seeman party", "tamil nationalist party", "mike party", "seeman", "naam tamilar katchi"],
        "slogan": "Puthiyathoru Desam Seivom (Let us create a new nation)",
        "symbol": "Mike (Broadcasting)",
        "founder": "S. P. Adithanar (Original) / Seeman (Revival)",
        "current_leader": "Seeman",
        "cm_candidate": "Seeman"
    },
    "tvk": {
        "name": "Tamilaga Vettri Kazhagam",
        "aliases": ["tvk", "vijay party", "thalapathy party", "vijay", "thalapathy", "trisha", "bussy"],
        "slogan": "Pirappokkum Ella Uyirkkum (All are equal by birth)",
        "symbol": "Whistle",
        "founder": "Vijay",
        "current_leader": "Vijay",
        "cm_candidate": "Vijay"
    },
    "vck": {
        "name": "Viduthalai Chiruthaigal Katchi",
        "aliases": ["vck", "pot party", "thirumavalavan party", "liberation panthers", "thirumavalavan"],
        "slogan": "Adanga Maru, Athu Meeru (Refuse to submit, Transgress the limits)",
        "symbol": "Earthen Pot",
        "founder": "M. Malalchami",
        "current_leader": "Thol. Thirumavalavan",
        "cm_candidate": "Thol. Thirumavalavan"
    },
    "pmk": {
        "name": "Pattali Makkal Katchi",
        "aliases": ["pmk", "mango party", "dr ramadoss party", "anbumani party", "anbumani", "ramadoss"],
        "slogan": "Social Justice and Development",
        "symbol": "Mango",
        "founder": "S. Ramadoss",
        "current_leader": "Anbumani Ramadoss",
        "cm_candidate": "Anbumani Ramadoss"
    },
    "mnm": {
        "name": "Makkal Needhi Maiam",
        "aliases": ["mnm", "torch party", "kamal party", "kamal haasan party", "kamal", "haasan"],
        "slogan": "Maiam (The Centre)",
        "symbol": "Battery Torch",
        "founder": "Kamal Haasan",
        "current_leader": "Kamal Haasan",
        "cm_candidate": "Kamal Haasan"
    },
    "inc": {
        "name": "Indian National Congress",
        "aliases": ["congress", "kai", "hand party", "inc", "tncc", "rahul gandhi party", "kharge"],
        "slogan": "Hand with the Common Man (Kai Kodupom)",
        "symbol": "Hand",
        "founder": "Allan Octavian Hume",
        "current_leader": "K. Selvaperunthagai (TN State President)",
        "cm_candidate": "N/A (Supporting M. K. Stalin)"
    },
    "cpi": {
        "name": "Communist Party of India",
        "aliases": ["cpi", "kathiraival", "sickle and grains", "communist", "india katchi"],
        "slogan": "Workers of the World, Unite!",
        "symbol": "Ears of Corn and Sickle",
        "founder": "M. N. Roy",
        "current_leader": "M. Veerapandian (State Secretary)",
        "cm_candidate": "N/A (Supporting M. K. Stalin)"
    },
    "cpim": {
        "name": "Communist Party of India (Marxist)",
        "aliases": ["cpim", "cpm", "hammer and sickle", "marxist party", "sattamunai"],
        "slogan": "Socialism is the Future",
        "symbol": "Hammer, Sickle and Star",
        "founder": "E. M. S. Namboodiripad / P. Sundarayya",
        "current_leader": "P. Shanmugam (State Secretary)",
        "cm_candidate": "N/A (Supporting M. K. Stalin)"
    },
    "mdmk": {
        "name": "Marumalarchi Dravida Munnetra Kazhagam",
        "aliases": ["mdmk", "vaiko party", "bambaram", "top party", "vaiko", "durai vaiko"],
        "slogan": "State Autonomy, Self-Respect",
        "symbol": "Top (Bambaram)",
        "founder": "Vaiko",
        "current_leader": "Vaiko",
        "cm_candidate": "Vaiko"
    },
    "ammk": {
        "name": "Amma Makkal Munnetra Kazhagam",
        "aliases": ["ammk", "cooker party", "ttv party", "dhinakaran", "ttv", "makkal selvan"],
        "slogan": "Retrieving the True Legacy of Amma",
        "symbol": "Pressure Cooker",
        "founder": "T. T. V. Dhinakaran",
        "current_leader": "T. T. V. Dhinakaran",
        "cm_candidate": "T. T. V. Dhinakaran"
    },
    "dmdk": {
        "name": "Desiya Murpokku Dravida Kazhagam",
        "aliases": ["dmdk", "captain party", "murasu", "drum party", "premalatha", "vijayakanth party"],
        "slogan": "Direct Answer, Right Action (Neraadi Pathil, Seriana Nadavadikai)",
        "symbol": "Murasu (Drum)",
        "founder": "Vijayakanth",
        "current_leader": "Premalatha Vijayakanth",
        "cm_candidate": "Premalatha Vijayakanth"
    },
    "tmc": {
        "name": "Tamil Maanila Congress (Moopanar)",
        "aliases": ["tmc", "vasan party", "bicycle party", "moopanar party", "gk vasan"],
        "slogan": "Prosperous Tamil Nadu, Strong India",
        "symbol": "Bicycle",
        "founder": "G. K. Moopanar",
        "current_leader": "G. K. Vasan",
        "cm_candidate": "G. K. Vasan"
    },
    "sdpi": {
        "name": "Social Democratic Party of India",
        "aliases": ["sdpi", "mubarak party", "freedom from fear"],
        "slogan": "Freedom from Fear, Freedom from Hunger",
        "symbol": "Party Flag with Stars (Registered)",
        "founder": "E. Abu Backer",
        "current_leader": "V. M. S. Mohamed Mubarak",
        "cm_candidate": "V. M. S. Mohamed Mubarak"
    }
};

// Keywords to identify INTENTS (Topics)
const INTENT_MAP = {
    "slogan": ["slogan", "motto", "tagline", "catchphrase"],
    "symbol": ["symbol", "logo", "icon", "sign", "emblem"],
    "founder": ["founder", "creator", "started by", "father"],
    "current_leader": ["leader", "head", "chief", "president"],
    "cm_candidate": ["cm", "chief minister", "candidate", "proposed cm"]
};

function identifyParty(text) {
    const lowerText = text.toLowerCase();
    for (const [key, data] of Object.entries(partyData)) {
        for (const alias of data.aliases) {
            // Use word boundary regex to prevent "dmk" from matching inside "admk"
            const regex = new RegExp(`\\b${alias.toLowerCase()}\\b`);
            if (regex.test(lowerText)) {
                return key;
            }
        }
    }
    return null;
}

function identifyIntents(text) {
    const foundIntents = [];
    const lowerText = text.toLowerCase();

    for (const [intent, keywords] of Object.entries(INTENT_MAP)) {
        for (const word of keywords) {
            const regex = new RegExp(`\\b${word.toLowerCase()}\\b`);
            if (regex.test(lowerText)) {
                foundIntents.push(intent);
                break; // Stop checking this intent if one keyword matches
            }
        }
    }
    return foundIntents;
}

export function processQuery(userText) {
    const lowerText = userText.toLowerCase();

    // Handle general queries first

    // 0. Check for out-of-scope regions
    const outOfScopeRegions = [
        "andhra", "andhra pradesh", "ap", "arunachal pradesh", "assam", "bihar",
        "chhattisgarh", "goa", "gujarat", "haryana", "himachal pradesh", "jharkhand",
        "karnataka", "kerala", "madhya pradesh", "mp", "maharashtra", "manipur",
        "meghalaya", "mizoram", "nagaland", "odisha", "punjab", "rajasthan", "sikkim",
        "telangana", "tripura", "uttar pradesh", "up", "uttarakhand", "west bengal",
        "delhi", "jammu", "kashmir", "puducherry", "india", "national"
    ];

    if (outOfScopeRegions.some(region => new RegExp(`\\b${region}\\b`).test(lowerText))) {
        return "I currently only have data for Tamil Nadu political parties. I cannot answer queries about other states or national level.";
    }

    // 1. Voting Guidelines
    const guidelinesKeywords = ["guideline", "guidelines", "how to vote", "voting process", "rules", "election"];
    if (guidelinesKeywords.some(keyword => lowerText.includes(keyword))) {
        return "For complete voting guidelines, please visit the official Election Commission of India website at https://eci.gov.in/";
    }

    // 2. List all parties
    const listPartiesKeywords = ["list", "all parties", "which parties", "show parties", "parties"];
    if (listPartiesKeywords.some(keyword => lowerText.includes(keyword))) {
        const partyList = Object.values(partyData).map(p => p.name);
        return `Here are the major parties I know about: \n${partyList.join(', \n')}`;
    }

    // 3. General Tamil Nadu Politics Queries
    const isCmQuery = ["cm of tamil nadu", "chief minister of tamil nadu", "current cm", "cm of tn", "who is the cm"].some(keyword => lowerText.includes(keyword));
    if (isCmQuery) {
        return "The current Chief Minister of Tamil Nadu is M. K. Stalin from the DMK party.";
    }

    const isAssemblyQuery = ["how many constituencies", "total seats", "assembly seats", "total constituencies"].some(keyword => lowerText.includes(keyword));
    if (isAssemblyQuery) {
        return "The Tamil Nadu Legislative Assembly has 234 constituencies.";
    }
    
    const isElectionYearQuery = ["next election", "upcoming election", "when is the election"].some(keyword => lowerText.includes(keyword));
    if (isElectionYearQuery) {
        return "The next Tamil Nadu Legislative Assembly election is scheduled to be held in 2026.";
    }

    // 1. Identify Party
    const partyKey = identifyParty(userText);

    if (!partyKey) {
        return "I can answer questions about Tamil Nadu election parties (like their Slogan, Symbol, Leader), current political facts (like the current CM or total seats), or provide general voting guidelines. Please specify what you'd like to know.";
    }

    // 2. Identify Intents (Topics)
    const intents = identifyIntents(userText);

    if (intents.length === 0) {
        return `I found you are talking about ${partyData[partyKey].name}, but I'm not sure what you want to know. Ask about their Symbol, Slogan, Leader, or CM Candidate.`;
    }

    // 3. Construct Response
    const answers = [];
    const partyInfo = partyData[partyKey];

    for (const intent of intents) {
        // Get readable label (e.g., "current_leader" -> "Current Leader")
        const label = intent.replace("_", " ").replace(/\w\S*/g, (w) => (w.replace(/^\w/, (c) => c.toUpperCase())));
        const value = partyInfo[intent] || "Not Available";
        answers.push(`the ${label} is ${value}`);
    }

    // Join answers naturally
    let responseText = `For ${partyInfo.name}, `;
    if (answers.length > 1) {
        responseText += answers.slice(0, -1).join(', ') + ', and ' + answers[answers.length - 1];
    } else {
        responseText += answers[0];
    }
    responseText += ".";

    return responseText;
}
