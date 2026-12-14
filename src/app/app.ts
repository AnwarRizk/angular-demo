import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { UserService } from './services/user';
import { Profile } from './profile/profile';

@Component({
  imports: [FormsModule, NgClass, Profile],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  constructor(private userService: UserService) {}

  isHighlighted = signal(false);

  users = [
    { name: 'John', age: 30, email: 'john@example.com' },
    { name: 'Jane', age: 25, email: 'jane@example.com' },
    { name: 'Bob', age: 35, email: 'bob@example.com' },
    { name: 'Alice', age: 28, email: 'alice@example.com' },
  ];

  get user() {
    return this.userService.getUser();
  }

  login() {
    this.userService.login('John', 'john@email.com');
    this.isHighlighted.set(true);
  }

  logout() {
    this.userService.logout();
    this.isHighlighted.set(false);
  }
}
