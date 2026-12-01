import { createAction } from '@reduxjs/toolkit';

// Action sans payload
export const accountApplyInterest = createAction('account/applyInterest');

// Action avec un payload
export const accountDeposit = createAction<number>('account/deposit');
export const accountWithdrawal = createAction<number>('account/withdrawal');

// Action avec un payload préparé
export const accountApplyFee = createAction('account/fee', (value: number) => {
  return {
    payload: {
      value,
      lastFee: new Date().toISOString()
    }
  }
});