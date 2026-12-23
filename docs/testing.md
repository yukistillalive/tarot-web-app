# Testing with dummy API responses

Paste into the browser console (dev server running, logged in) to simulate a reading without calling the Tarot API. The reading is added to the history view in memory but is not saved to Firestore.

### Three Card Reading
```js
window.myModel.setDivineQuery("Will my career change bring me happiness?");
window.myModel.setDivineType("Past-Present-Future");

const response = {
    "success": true,
    "data": {
        "cards": [
            { "position": 1, "name": "The Fool", "orientation": "upright", "image": "major_arcana_fool.png" },
            { "position": 2, "name": "6 of Wands", "orientation": "upright", "image": "minor_arcana_wands_6.png" },
            { "position": 3, "name": "4 of Cups", "orientation": "reversed", "image": "minor_arcana_cups_4.png" }
        ],
        "positions": ["Past", "Present", "Future"],
        "interpretation": "The Fool signals a bold new beginning. Six of Wands brings recognition and momentum. Four of Cups reversed suggests a turning point — embrace what is being offered."
    }
};

const id = Date.now();
window.myModel.setTarotApiResponse(response);
window.myModel.addHistoryRecord(id);
window.location.hash = "#/results/" + id;
```

### Relationship Reading
```js
window.myModel.setDivineQuery("What does my partner truly feel about me?");
window.myModel.setDivineType("Relationship");

const response = {
    "success": true,
    "data": {
        "cards": [
            { "position": 1, "name": "The Lovers", "orientation": "upright", "image": "major_arcana_lovers.png" },
            { "position": 2, "name": "2 of Cups", "orientation": "upright", "image": "minor_arcana_cups_2.png" },
            { "position": 3, "name": "King of Swords", "orientation": "reversed", "image": "minor_arcana_swords_king.png" },
            { "position": 4, "name": "The Moon", "orientation": "reversed", "image": "major_arcana_moon.png" }
        ],
        "positions": ["You", "Your Partner", "The Bond", "What to Watch"],
        "interpretation": "The Lovers confirms deep emotional connection. Two of Cups reflects mutual affection. King of Swords reversed warns against cold communication. The Moon reversed suggests hidden feelings are surfacing."
    }
};

const id = Date.now();
window.myModel.setTarotApiResponse(response);
window.myModel.addHistoryRecord(id);
window.location.hash = "#/results/" + id;
```

### Life Purpose Reading
```js
window.myModel.setDivineQuery("What is my true calling in life?");
window.myModel.setDivineType("Life Purpose");

const response = {
    "success": true,
    "data": {
        "cards": [
            { "position": 1, "name": "The Star", "orientation": "upright", "image": "major_arcana_star.png" },
            { "position": 2, "name": "8 of Pentacles", "orientation": "upright", "image": "minor_arcana_pentacles_8.png" },
            { "position": 3, "name": "The World", "orientation": "upright", "image": "major_arcana_world.png" },
            { "position": 4, "name": "Ace of Wands", "orientation": "upright", "image": "minor_arcana_wands_ac.png" },
            { "position": 5, "name": "The Hermit", "orientation": "reversed", "image": "major_arcana_hermit.png" }
        ],
        "positions": ["Your Gift", "Your Path", "Your Destination", "What Ignites You", "What to Release"],
        "interpretation": "The Star reveals a healing and inspiring purpose. Eight of Pentacles calls for dedicated mastery. The World promises fulfilment through completion. Ace of Wands sparks creative passion. The Hermit reversed urges you to stop isolating your gifts from the world."
    }
};

const id = Date.now();
window.myModel.setTarotApiResponse(response);
window.myModel.addHistoryRecord(id);
window.location.hash = "#/results/" + id;
```
