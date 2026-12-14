import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-user-card',
  styleUrl: './user-card.css',
  templateUrl: './user-card.html',
})
export class UserCard {
  @Input() name = '';
  @Input() age = 0;
  @Input({ required: true }) email = '';
}
