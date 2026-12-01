import { configureStore } from '@reduxjs/toolkit';
import accountReducer from './account/account.reducer';

// Configuration du store de Redux avec les différents reducers
export const store = configureStore({
  reducer: {
    account: accountReducer
  },
  devTools: import.meta.env.DEV
})

// Définition du typage des éléments du store
// → https://redux.js.org/usage/usage-with-typescript#define-root-state-and-dispatch-types

// - Le store
export type AppStore = typeof store;

// - Le state du store
export type AppStoreState = ReturnType<AppStore['getState']>

// - Le dispatcher du store
export type AppStoreDispatch = AppStore['dispatch'];