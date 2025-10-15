import { createReducer, on } from '@ngrx/store';
import { increment, decrement, reset } from './acciones';

export interface CounterState {
  count: number;
}

export const initialState: CounterState = {
  count: 0,
};

export const counterReducer = createReducer(
  initialState,
  on(increment, (state, { amount }) => ({ ...state, count: state.count + amount })),
  on(decrement, (state, { amount }) => ({ ...state, count: state.count - amount })),
  on(reset, (state) => ({ ...state, count: 0 }))
);
