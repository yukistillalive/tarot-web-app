import { tarotReading, getCardDetails } from "../persistence/TarotApiRepository.js";

// Side effects towards the Tarot API: react to requests in the model, report results back through model actions.
export function connectToApi(model, reaction) {
    reaction(readingRequestACB, runReadingACB);
    reaction(cardDetailsRequestACB, fetchCardDetailsACB);

    function readingRequestACB() { return model.readingRequest; }
    function runReadingACB(request) {
        if (!request) return;
        const promise = tarotReading(request);
        model.setDivinePromise(promise);
        promise.then(readingResolvedACB, readingRejectedACB);

        function readingResolvedACB(response) { model.resolveDivinePromise(promise, response); }
        function readingRejectedACB(error) { model.rejectDivinePromise(promise, error); }
    }

    function cardDetailsRequestACB() { return model.cardDetails; }
    function fetchCardDetailsACB(details) {
        const cardId = details.cardId;
        if (!cardId) return;
        getCardDetails(cardId).then(detailsResolvedACB, detailsRejectedACB);

        function detailsResolvedACB(data) { model.setCardDetails(cardId, data); }
        function detailsRejectedACB(error) { model.setCardDetailsError(cardId, error.message || String(error)); }
    }
}
