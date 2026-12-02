import { createAsyncThunk } from '@reduxjs/toolkit';

export const ageRequest = createAsyncThunk(
  'age/request',
  async (name: string) => {
    const url = `https://api.agify.io/?name=${name}&country_id=fr`;

    const response = await fetch(url);

    if (!response.ok) {
      // Possibilité de déclancher une action à la place de l'erreur (ThunkAPI)
      throw new Error(`Request Error ${response.status}`);
    }

    // ↓ Utilisation de typescript rapide (et bourin :D)
    const data = (await response.json()) as { name: string, age: number | null; };

    if (data.age === null) {
      throw new Error(`${name} not found`);
    }

    return data as { name: string, age: number; }
  }
);