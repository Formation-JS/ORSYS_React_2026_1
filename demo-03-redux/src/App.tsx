import './App.css'
import AccountDisplayBalance from './features/Account/AccountDisplayBalance';
import AccountUserOperation from './features/Account/AccountUserOperation';
import AgeTester from './features/Age/AgeTester';

function App() {

  return (
    <>
      <h1>Demo redux</h1>
      <h2>Mise en place du store</h2>
      <AccountDisplayBalance />
      <AccountUserOperation />

      <h2>Utilisation de action complexe → AsyncThunk</h2>
      <AgeTester />
    </>
  )
}

export default App
