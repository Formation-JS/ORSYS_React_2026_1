import { createReducer } from '@reduxjs/toolkit';
import { ageRequest } from './age.action';

type AgeState = {
  isLoading: boolean;
  data: {
    name: string;
    age: number;
  } | null;
  message: string;
}

const initialState : AgeState = {
  isLoading: false,
  data: null,
  message: 'Etat initial'
};

const ageReducer = createReducer(initialState, builder => {
  
  // Utilisation du "addCase" pour chaque étape de l'action asyncThunk
  builder
    .addCase(ageRequest.pending, (state) => {
      state.isLoading = true;
      state.data = null;
      state.message = 'Lancement de la requete';
    })
    .addCase(ageRequest.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.message = 'Requete terminé';
    })
    .addCase(ageRequest.rejected, (state, action) => {
      state.isLoading = false;
      state.message = `Requete en erreur : ${action.error.message}`
    })
});

export default ageReducer;