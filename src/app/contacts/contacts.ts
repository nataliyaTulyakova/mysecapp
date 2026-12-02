import { Component, computed, signal } from '@angular/core';
import { FormsModule} from '@angular/forms';
import type { NgForm } from '@angular/forms'
import { MapLocationBtn } from '../shared/map-location-btn/map-location-btn';
@Component({
  selector: 'app-contacts',
  imports: [FormsModule, MapLocationBtn],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css',
})
export class Contacts {
  readonly contactAddress = signal('м. Київ, вул. Хрещатик, 22 (Координаційний штаб проєкту)');
  name = '';
  email = '';
  subject = '';
  message = '';
  readonly submitted = signal(false);

  onSubmit(form: NgForm): void {
  if (form.invalid) {
    return;
  }

  console.log('Дані форми:', {
    name: this.name.trim(),
    email: this.email.trim(),
    subject: this.subject.trim(),
    message: this.message.trim()
  });

  this.submitted.set(true);
  form.resetForm();
}


 
}


