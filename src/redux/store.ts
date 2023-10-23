import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { gameStateReducer } from "./reducers/GameState";
import storage from "redux-persist/lib/storage";
import hardSet from "redux-persist/es/stateReconciler/hardSet";
import persistReducer from "redux-persist/es/persistReducer";
import persistStore from "redux-persist/es/persistStore";

const rootReducer = combineReducers({
  gameState: gameStateReducer,
});

const persistConfig = {
  key: "root",
  keyPrefix: "",
  storage,
  stateReconciler: hardSet,
  blacklist: [""],
};

const pReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: pReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export type RootState = ReturnType<typeof store.getState>;

export const persistor = persistStore(store);
export default store;
