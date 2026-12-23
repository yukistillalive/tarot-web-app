import { toJS } from "mobx";
import * as HistoryRepository from "../persistence/HistoryRepository.js";

// Coordinates model state and Firestore for reading history.

// After a completed reading: add it to the model, then save it for the logged-in user
export function persistNewReading(model) {
    const record = model.addHistoryRecord(model.currentReadingId);
    const user = model.currentUser;
    if (!user) return Promise.resolve(record);

    return HistoryRepository.saveHistoryRecord(user.uid, toJS(record))
        .then(function savedACB(docRef) { model.setHistoryRecordFirebaseId(record.id, docRef.id); })
        .catch(function saveErrorACB(err) { console.error("Failed to save history:", err); });
}

// After login: fetch saved readings into the model
export function loadHistoryIntoModel(model) {
    const user = model.currentUser;
    if (!user) return Promise.resolve();

    return HistoryRepository.loadHistoryRecords(user.uid)
        .then(function historyLoadedACB(records) { model.setHistoryRecords(records); })
        .catch(function historyErrorACB(err) { console.error("Failed to load history:", err); });
}
