import { tarotCards } from "/src/data/tarotCards.js";
import { getCardImagePath, getCardId } from "/src/data/cardMap.js";

// Application state and synchronous mutators only.
// Side effects (API, Firebase) live in TarotApiService.js / PersistenceService.js and react to this state.

export const model = {

    // Auth (Tianyang)

    currentUser: null,      // Firebase user object, set by onAuthStateChanged
    isLoggedIn: false,      // true when currentUser is non-null
    photoURL: null,         // tracked separately so MobX reacts to avatar updates
    authInitialized: false, // false until onAuthStateChanged fires for the first time

    // Called by onAuthStateChanged (see PersistenceService.js)
    setUser(user) {
        this.currentUser = user;
        this.isLoggedIn = !!user;
        this.photoURL = user ? user.photoURL : null;
        this.resetReading();
        this.historyRecords = [];
    },

    setAuthInitialized() { this.authInitialized = true; },

    setPhotoURL(photoURL) { this.photoURL = photoURL; },


    // Dash Page (Yue)

    divineParam: {},        // { type: string, query: string } — user's current spread selection
    readingRequest: null,   // { id, type, query } — set by startDivination; TarotApiService reacts to it
    divinePromise: { promise: null, data: null, error: null }, // state of the in-flight API request
    currentReadingId: null, // ID generated at the start of a reading; used for /results/:recordId routing

    setDivineType(type) { this.divineParam.type = type; },
    setDivineQuery(query) { this.divineParam.query = query; },

    // Only records the user's intent; the API call is a side effect handled in TarotApiService.js
    startDivination() {
        this.currentReadingId = Date.now();
        this.readingRequest = { id: this.currentReadingId, ...this.divineParam };
    },

    setDivinePromise(promise) { this.divinePromise = { promise: promise, data: null, error: null }; },

    resolveDivinePromise(promise, response) {
        if (this.divinePromise.promise !== promise) return; // stale request, a newer one has started
        this.setTarotApiResponse(response);
        this.divinePromise.data = response;
    },

    rejectDivinePromise(promise, error) {
        if (this.divinePromise.promise !== promise) return;
        this.divinePromise.error = error;
    },

    // Clears the current reading (e.g. on login/logout)
    resetReading() {
        this.cards = [];
        this.positions = [];
        this.interpretation = "";
        this.error = null;
        this.divineParam = {};
        this.readingRequest = null;
        this.divinePromise = { promise: null, data: null, error: null };
        this.currentReadingId = null;
    },


    // Results Page (Yue & Guoxi)

    cards: [],           // processed card array with local image paths resolved
    positions: [],       // position labels from the API
    interpretation: "",  // AI-generated reading text
    error: null,

    // Maps API card names to local image assets, then stores processed data
    setTarotApiResponse(apiResponse) {
        if (apiResponse?.success) {
            const cardsWithImages = (apiResponse.data.cards || []).map(function mapCardACB(card) {
                const imagePath = getCardImagePath(card.name, tarotCards);
                return {
                    ...card,
                    image: imagePath || card.image,
                    cardId: getCardId(card.name),
                };
            });
            this.cards = cardsWithImages;
            this.positions = apiResponse.data.positions || [];
            this.interpretation = apiResponse.data.interpretation || "";
            this.error = null;
        } else {
            this.error = "Failed to load";
        }
    },


    // History Page (Yue)

    historyRecords: [],  // list of past readings, newest first

    setHistoryRecords(records) { this.historyRecords = records; },

    setHistoryRecordFirebaseId(readingId, firebaseId) {
        const record = this.historyRecords.find(function findRecordACB(r) { return r.id === readingId; });
        if (record) record.firebaseId = firebaseId;
    },

    // Updates application state only; HistoryService.persistNewReading also saves it
    addHistoryRecord(readingId) {
        const record = {
            id: readingId,
            date: new Date().toLocaleString(),
            type: this.divineParam.type || "Past-Present-Future",
            question: this.divineParam.query || "",
            cards: this.cards,
            positions: this.positions,
            interpretation: this.interpretation,
        };
        this.historyRecords.unshift(record);
        this.divineParam.query = "";
        return this.historyRecords[0]; // the observable copy, so later updates stay reactive
    },



    // Library Page (Yuewei)

    allTarots: tarotCards,  // full card list, filtered/sorted in place by doSearch

    doSearch(params) {
        const query = (params.query || "").toLowerCase();
        const type = params.type || "";
        let results = [...tarotCards];
        if (type) {
            results = results.filter(function filterByTypeACB(card) {
                if (type === "Major Arcana")
                    return card.name.startsWith("The") ||
                        ["Fool", "Magician", "Strength", "Justice", "Judgement", "Death", "Temperance", "Wheel of Fortune"]
                            .some(function(w) { return card.name.includes(w); });
                return card.name.includes(type.slice(0, -1));
            });
        }
        if (query) {
            results = results.sort(function sortCardsACB(cardA, cardB) {
                const isAMatch = cardA.name.toLowerCase().includes(query);
                const isBMatch = cardB.name.toLowerCase().includes(query);
                if (isAMatch && !isBMatch) return -1;
                if (!isAMatch && isBMatch) return 1;
                return 0;
            });
        }
        this.allTarots = results;
    },


    // Details Page (Yuewei)

    cardDetails: { cardId: null, loading: false, data: null, error: null }, // fetched by TarotApiService on request

    requestCardDetails(cardId) { this.cardDetails = { cardId: cardId, loading: true, data: null, error: null }; },

    setCardDetails(cardId, data) {
        if (this.cardDetails.cardId !== cardId) return;
        this.cardDetails.data = data;
        this.cardDetails.loading = false;
    },

    setCardDetailsError(cardId, message) {
        if (this.cardDetails.cardId !== cardId) return;
        this.cardDetails.error = message;
        this.cardDetails.loading = false;
    },

    // Finds the image for a given cardId by searching divination results then full library
    getCardImage(cardId) {
        const available = [...(this.cards || []), ...tarotCards];
        const matched = available.find(function findCardACB(c) { return getCardId(c.name) === cardId; });
        return matched?.image || null;
    },

}
