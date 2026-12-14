import { Component } from '@angular/core';
import { UserService } from '../services/user';

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  constructor(private userService: UserService) {}

  get user() {
    return this.userService.getUser();
  }
}
