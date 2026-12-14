import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private currentUser = signal({
    name: 'Guest',
    email: '',
    isLoggedIn: false,
  });

  getUser() {
    return this.currentUser();
  }

  login(name: string, email: string) {
    this.currentUser.set({
      name,
      email,
      isLoggedIn: true,
    });
  }

  logout() {
    this.currentUser.set({
      name: 'Guest',
      email: '',
      isLoggedIn: false,
    });
  }
}
