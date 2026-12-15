import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ContactForm } from './contact-form/contact-form';
@Component({
  imports: [FormsModule, RouterOutlet, RouterLinkWithHref, ContactForm],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
