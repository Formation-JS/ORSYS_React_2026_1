import { Suspense, use } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import type { Weather } from '../../@types/weather';

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather?q=__CITY__&appid=__API_KEY__&units=metric&lang=fr';
const EXPIRES_DELAY = 30_000;

//! Méthode pour la requete AJAX avec un mise en cache de l'objet "promesse"
// Un "dico" pour mettre en cache les données
type CacheEntry = {
  promise: Promise<Weather>;
  expiresAt: number;
};
const weatherCache = new Map<string, CacheEntry>();

// Méthode qui permet de faire la requete en utilisant le cache
function getWeather(city: string): Promise<Weather> {
  const key = city.trim().toLowerCase();

  // Vérification du cache
  const cached = weatherCache.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.promise; // Conserver la référence de l'objet promesse
  }

  // Envoi de la requete
  const url = BASE_URL
    .replace('__CITY__', city)
    .replace('__API_KEY__', import.meta.env.VITE_WEATHER_API_KEY);

  const promise = fetch(url).then(rep => {
    // Gestion des requetes en erreur (code 4xx et 5xx)
    if (!rep.ok) {
      throw new Error(`Request error : ${rep.status}`);
    }

    // Parse en JSON du body
    return rep.json();
  }) as Promise<Weather>;

  // Met en cache la promesse
  weatherCache.set(key, {
    promise,
    expiresAt: Date.now() + EXPIRES_DELAY
  });

  // Réaction à l'erreur de la requete pour la retiré du cache
  promise.catch(() => {
    if(weatherCache.get(key)?.promise === promise) {
      weatherCache.delete(key);
    }
  })

  return promise;
}



//! Composant principal pour réaliser la requete
type WeatherRequesterProps = {
  city: string;
};
export default function WeatherRequester({ city }: WeatherRequesterProps) {

  // Récuperation de la promesse stable → Mise en cache
  const promise = getWeather(city);

  // Rendu avec : 
  // - ErrorBoundary : Gestion de l'erreur
  // - Suspense : Gestion du chargement (Promesse en pending)
  // - WeatherRequesterInner : Composant pour afficher le résultat
  return (
    <>
      <h2>Exemple de la requete</h2>
      <ErrorBoundary fallback={<WeatherRequesterError />}>
        <Suspense fallback={<WeatherRequesterLoader />}>
          <WeatherRequesterInner promise={promise} />
        </Suspense>
      </ErrorBoundary>
    </>
  );
}

//! Composants de résutlat
type WeatherRequesterInnerProps = {
  promise: Promise<Weather>;
};
function WeatherRequesterInner({ promise }: WeatherRequesterInnerProps) {

  // Utilisation de la méthode "use" pour lire le contenu de la promesse
  const data = use(promise);

  return (
    <div>
      <p>{data.name} {data.sys.country}</p>
      <p>{data.weather[0]?.description ?? 'Pas de description'}</p>
      <p>{data.main.temp.toLocaleString(undefined, { style: 'unit', unit: 'celsius' })}</p>
    </div>
  );
}

function WeatherRequesterLoader() {
  return <p>Chargement en cours...</p>;
}

function WeatherRequesterError() {
  return <p>Erreur lors de la requete</p>;
}