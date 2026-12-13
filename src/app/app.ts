import { Component, signal } from '@angular/core';
@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // count = 0;
  count = signal(0);

  increment() {
    // this.count++;
    this.count.update((value) => value + 1);
  }

  decrement() {
    // this.count--;
    this.count.update((value) => value - 1);
  }
}
