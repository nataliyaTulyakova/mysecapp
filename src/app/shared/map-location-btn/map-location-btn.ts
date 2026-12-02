import { Component, computed, input, signal } from '@angular/core';

@Component({
  selector: 'app-map-location-btn',
  imports: [],
  templateUrl: './map-location-btn.html',
  styleUrl: './map-location-btn.css',
})
export class MapLocationBtn {

  readonly query = input<string>('');

  readonly isOpen = signal(false);

  readonly locationLabel = computed(() => this.query().trim() || 'Офіс компанії');

  readonly googleMapsUrl = computed(() => {
    const encoded = encodeURIComponent(this.locationLabel());
    return `https://www.google.com/maps/search/?api=1&query=${encoded}`;
  });

  readonly embedUrl = computed(() => {
    const encoded = encodeURIComponent(this.locationLabel());
    return `https://maps.google.com/maps?q=${encoded}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  });

  toggleMap(): void {
    this.isOpen.update((open) => !open);
  }
}

