import { useSelector } from 'react-redux';
import type { AppStoreState } from '../../store/store';

export default function AccountDisplayBalance() {

  // Consomation du store redux
  const balance = useSelector((state: AppStoreState) => state.account.balance);

  return (
    <p>Balance du compte : {balance}</p>
  );
}