import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-archive',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './archive.html',
  styleUrl: './archive.css',
})
export class Archive {
  readonly heading = signal('Архів і команда');
  readonly description = signal(
    'Розділ формується разом із матеріалами, які надсилають учасники кампанії.'
  );
}
