import { model } from "/src/model/TarotModel.js";
import { observable, action, configure, reaction } from "mobx";

// State may only change inside actions
configure({ enforceActions: "observed" });

// Every model method that changes state is an action. getCardImage only reads
// state, so it stays a plain function and remains tracked when called from an observer.
const READ_ONLY_METHODS = ["getCardImage"];
const annotations = {};
Object.keys(model).forEach(function annotateACB(key) {
    if (typeof model[key] === "function" && !READ_ONLY_METHODS.includes(key)) annotations[key] = action;
});

export const reactiveModel = observable(model, annotations);

// for debug purpose
window.myModel = reactiveModel;
