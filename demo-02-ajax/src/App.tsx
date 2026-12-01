import './App.css';
import WeatherRequester from './components/Weather/WeatherRequester';

function App() {

  return (
    <>
      <h1>Demo Ajax</h1>
      <WeatherRequester city='Montpellier' />
      <WeatherRequester city='Bruxelles' />
    </>
  );
}

export default App;
