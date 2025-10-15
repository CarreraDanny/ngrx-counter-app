import { Component, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { increment, decrement, reset } from '../../store/acciones';
import { CounterState } from '../../store/reducer';

@Component({
  selector: 'app-counter',
  templateUrl: './counter.html',
  styleUrls: ['./counter.css']
})
export class CounterComponent implements OnDestroy {
  count: number = 0;
  private subscription: Subscription;

  constructor(private store: Store<{ counter: CounterState }>) {
    // Nos suscribimos al estado del Store
    this.subscription = this.store.select(state => state.counter.count)
      .subscribe(value => this.count = value);
  }

 increment() {
  this.store.dispatch(increment({ amount: 3 })); // suma 5
}

decrement() {
  this.store.dispatch(decrement({ amount: 1 })); // resta 2
}

reset() {
  this.store.dispatch(reset()); // sigue igual
}
  // Desuscribirse al destruir el componente
  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
