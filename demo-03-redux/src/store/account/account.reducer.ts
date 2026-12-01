import { createReducer } from '@reduxjs/toolkit';
import { accountApplyFee, accountApplyInterest, accountDeposit, accountWithdrawal } from './account.action';

type AccountState = {
  balance: number;
  lastFee: string | null;
  lastTypeOperation: 'Deposit'|'Withdrawal'|'Bank';
}

const initialState : AccountState = {
  balance: 20,
  lastFee: null,
  lastTypeOperation: 'Bank'
};

const accountReducer = createReducer(initialState, builder => {
  builder
    .addCase(accountDeposit, (state, action) => {
      state.balance += action.payload;
      state.lastTypeOperation = 'Deposit';
    })
    .addCase(accountWithdrawal, (state, action) => {
      state.balance -= action.payload;
      state.lastTypeOperation = 'Withdrawal';
    })
    .addCase(accountApplyInterest, (state) => {
      state.balance = state.balance + (state.balance * 0.05);
      state.lastTypeOperation = 'Bank';
    })
    .addCase(accountApplyFee, (state, action) => {
      state.balance = state.balance - (action.payload.value + (state.balance * 0.01));
      state.lastFee = action.payload.lastFee;
      state.lastTypeOperation = 'Bank';
    })
});
export default accountReducer;