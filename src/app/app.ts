import { Component, signal } from '@angular/core';
import { CounterComponent } from './components/counter/counter';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CounterComponent],
  templateUrl: './app.html'
})
export class App {
  protected readonly title = signal('counter-app-redux');
}
