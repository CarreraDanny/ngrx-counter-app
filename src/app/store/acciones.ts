import { createAction, props } from '@ngrx/store';

// Ahora incrementa o decrementa según un valor recibido
export const increment = createAction(
  '[Counter] Increment',
  props<{ amount: number }>() // payload
);

export const decrement = createAction(
  '[Counter] Decrement',
  props<{ amount: number }>() // payload
);

export const reset = createAction('[Counter] Reset'); // no necesita payload
