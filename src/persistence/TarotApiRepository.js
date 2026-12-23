import { PROXY_URL, PROXY_KEY } from "./apiConfig.js";

function gotResponseACB(response) {
  if(!response.ok) // equal to 200
      throw new Error("Response was not 200");
    return response.json(); 
}

function gotCardArrayACB(data) {
    if (!data.success || !data.data) {
    throw new Error("No results in API response");
    }
  return data;
}

function handleErrorACB(error) {
  throw error;
}

const SPREAD_TYPE_TO_ENDPOINT = {
    "Past-Present-Future": "/api/three-card",
    "Relationship":        "/api/relationship",
    "Life Purpose":        "/api/life-purpose",
};

export function getCardDetails(cardId) {
    return fetch("https://tarotapi.dev/api/v1/cards/" + cardId)
        .then(function (response) {
            if (!response.ok)
                throw new Error("Card not found. Please check the card ID.");
            return response.json();
        })
        .then(function (data) {
            return data.card;
        })
        .catch(handleErrorACB);
}

// promise handler, calling in the model
export function tarotReading(divineParam) {
    const endpoint = SPREAD_TYPE_TO_ENDPOINT[divineParam.type] || "/api/three-card";
    const url = PROXY_URL + endpoint;
    return fetch(url, {
    method: 'POST', // REST, HTTP method
    headers: {
        'X-DH2642-Key': PROXY_KEY,
        'X-DH2642-Group': "100",
        'x-rapidapi-key': import.meta.env.VITE_RAPIDAPI_KEY,
        'x-rapidapi-host': 'tarot-ai-reading.p.rapidapi.com',
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
		spread_type: divineParam.type
	})
  })
  .then(gotResponseACB) // handlerACB1: check http status
  .then(gotCardArrayACB) // handlerACB2: parse data
  .catch(handleErrorACB); // error hander
}
