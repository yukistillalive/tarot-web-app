import { auth } from "../persistence/firebaseConfig.js";
import { onAuthStateChanged } from "firebase/auth";
import { loadHistoryIntoModel, persistNewReading } from "./HistoryService.js";

// Side effects towards Firebase: auth state into the model, finished readings into Firestore.
export function connectToPersistence(model, reaction) {
    onAuthStateChanged(auth, authChangedACB);
    reaction(readingDataACB, readingResolvedACB);

    function authChangedACB(user) {
        model.setUser(user);
        model.setAuthInitialized();
        if (user) loadHistoryIntoModel(model);
    }

    function readingDataACB() { return model.divinePromise.data; }
    function readingResolvedACB(data) {
        if (!data) return; // state was reset or a new request started
        persistNewReading(model);
    }
}
