import { Component } from '@angular/core';
import { Counter } from '../../counter/counter';

@Component({
  imports: [Counter],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
