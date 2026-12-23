import { db } from "./firebaseConfig.js";
import { collection, addDoc, getDocs, deleteDoc, doc, query, orderBy } from "firebase/firestore";

// Low-level Firestore access for reading history

export function saveHistoryRecord(uid, record) {
    const colRef = collection(db, "users", uid, "historyRecords");
    return addDoc(colRef, record);
}

export function loadHistoryRecords(uid) {
    const colRef = collection(db, "users", uid, "historyRecords");
    const q = query(colRef, orderBy("id", "desc")); // id is Date.now(), descending = newest first
    return getDocs(q).then(function snapshotACB(snapshot) {
        const records = [];
        snapshot.forEach(function docACB(docSnap) {
            records.push({ ...docSnap.data(), firebaseId: docSnap.id });
        });
        return records;
    });
}

export function deleteHistoryRecord(uid, firebaseId) {
    return deleteDoc(doc(db, "users", uid, "historyRecords", firebaseId));
}
