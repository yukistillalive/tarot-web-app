# Tarot Web App

A React web app for Tarot divination with three spread types (Past-Present-Future, Relationship, Life Purpose). Users draw cards, receive AI-generated interpretations, and revisit past readings in a history view.

**Stack:** React, MobX, Firebase (Auth, Firestore, Storage), HeroUI, Vite

**Team:** Yue Zhu, Yuewei He, Tianyang Lu, Guoxi Pan. My responsibilities: DashView and HistoryView, API requests for the three reading types, component state management, and reviewing and maintaining the MVP architecture.

<p align="center">
  <img src="public/ui-1.png" alt="Main view" width="100%">
</p>

<p align="center">
  <img src="public/ui-2.png" alt="UI 2" width="32%">
  <img src="public/ui-3.png" alt="UI 3" width="32%">
  <img src="public/ui-4.png" alt="UI 4" width="32%">
</p>

## Features

- Three spread types with AI interpretations via the Tarot AI Reading API
- Tarot encyclopedia with search and filtering
- Card detail pages with upright/reversed meanings
- Reading history with session restore
- Email/password and Google sign-in, avatar upload

## Setup

```bash
npm install
cp .env.local.example .env.local   # then fill in its values
npm run dev
```

Avatar uploads need the Storage rules in [storage.rules](storage.rules). Deploy them with `firebase deploy --only storage`.

## Deploy to Firebase

```bash
npm install -g firebase-tools   # once
firebase login
firebase use <project-id>       # or edit .firebaserc
npm run build                   # bakes the VITE_* values from .env.local into dist/
firebase deploy                 # hosting + storage rules; use --only hosting to skip the rules
```

One-time setup in the Firebase console:
- **Authentication:** enable Email/Password and Google, and add the hosting domains (`<project-id>.web.app`, `<project-id>.firebaseapp.com`) under Settings → Authorized domains.
- **Firestore:** create a database and allow each user to access their own history:
  ```
  match /users/{uid}/historyRecords/{doc} {
    allow read, write: if request.auth != null && request.auth.uid == uid;
  }
  ```

## Architecture

Model-View-Presenter.

```
src/
  index.jsx                  # connects side effects, renders ReactRoot
  mobxReactiveModel.js       # Makes the model observable
  model/
    TarotModel.js            # Model state
  data/
    tarotCards.js            # Static card data
    cardMap.js               # Map card name to local image path and ID
  presenters/                # Presenters
  views/                     # Views and third-party components
  services/
    AuthService.js           # Auth logic and validation
    HistoryService.js        # Coordinates model and Firestore for history
    TarotApiService.js       # Tarot API requests triggered as model state side effects
    PersistenceService.js    # Auth state into the model, finished readings into Firestore triggered as model state side effects
  persistence/
    AuthRepository.js        # Firebase Auth/Storage calls
    HistoryRepository.js     # Firestore access
    TarotApiRepository.js    # Tarot API fetch functions
    firebaseConfig.js        # Firebase initialisation
    apiConfig.js             # API env config
```

## Third-Party Components

| Component | Source | Used in |
|---|---|---|
| HeroUI (`@heroui/react`) | [heroui.com](https://www.heroui.com) | Login, header, dashboard, history, search and suspense views |
| TextType | [Reactbits](https://reactbits.dev/text-animations/text-type) | `dashView.jsx` animated prompt text |
| TiltedCard | [Reactbits](https://reactbits.dev/components/tilted-card) | `resultsView.jsx` hoverable cards |

## Testing

To simulate API responses, see [docs/testing.md](docs/testing.md).
