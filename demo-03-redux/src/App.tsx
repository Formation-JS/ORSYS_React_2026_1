import './App.css'
import AccountDisplayBalance from './features/Account/AccountDisplayBalance';
import AccountUserOperation from './features/Account/AccountUserOperation';

function App() {

  return (
    <>
      <h1>Demo redux</h1>
      <AccountDisplayBalance />

      <AccountUserOperation />
    </>
  )
}

export default App
