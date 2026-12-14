import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserCard } from './user-card/user-card';
import { NgClass } from '@angular/common';

@Component({
  imports: [FormsModule, UserCard, NgClass],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  userName = 'Guest';
  isLoggedIn = signal(true);
  isHighlighted = signal(false);

  users = [
    { name: 'John', age: 30, email: 'john@example.com' },
    { name: 'Jane', age: 25, email: 'jane@example.com' },
    { name: 'Bob', age: 35, email: 'bob@example.com' },
    { name: 'Alice', age: 28, email: 'alice@example.com' },
  ];

  login() {
    this.isLoggedIn.set(true);
    this.isHighlighted.set(true);
    this.userName = 'John Doe';
  }

  logout() {
    this.isLoggedIn.set(false);
    this.isHighlighted.set(false);
    this.userName = 'Guest';
  }
}
