import { Component, computed, input, signal, inject} from '@angular/core';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';

@Component({
  selector: 'app-map-location-btn',
  imports: [],
  templateUrl: './map-location-btn.html',
  styleUrl: './map-location-btn.css',
})
export class MapLocationBtn {

  private readonly sanitizer=inject(DomSanitizer);
  readonly query = input<string>('');

  readonly isOpen = signal(false);

  readonly locationLabel = computed(() =>{ 
    const trimmedquery = this.query().trim();
    return trimmedquery || 'м. Київ, Хрещатик, 22';
    });

  readonly googleMapsUrl = computed(() => {
    const encoded = encodeURIComponent(this.locationLabel());
    return `https://www.google.com/maps/search/?api=1&query=${encoded}`;
  });

  readonly embedUrl = computed<SafeResourceUrl>(() => {
    const encoded = encodeURIComponent(this.locationLabel());
    const url=`https://maps.google.com/maps?q=${encoded}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });

  toggleMap(): void {
    this.isOpen.update((open) => !open);
  }
}

