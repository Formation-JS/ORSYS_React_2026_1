import { useId } from 'react';
import { useDispatch } from 'react-redux';
import type { AppStoreDispatch } from '../../store/store';
import { accountDeposit, accountWithdrawal } from '../../store/account/account.action';

export default function AccountUserOperation() {

  const inputId = useId();
  const dispatch = useDispatch<AppStoreDispatch>();

  const handleDeposit = (formData : FormData) => {
    const val = parseInt(formData.get('val')?.toString() ?? '');
    dispatch(accountDeposit(val));
  }

  const handleWithdrawal = (formData : FormData) => {
    const val = parseInt(formData.get('val')?.toString() ?? '');
    dispatch(accountWithdrawal(val));
  }

  return (
    <form>
      <div>
        <label htmlFor={inputId}>Montant : </label>
        <input id={inputId} type='number' name='val' />
      </div>
      <div>
        <button formAction={handleDeposit}>Dépot</button>
        <button formAction={handleWithdrawal}>Retrait</button>
      </div>
    </form>
  )
}