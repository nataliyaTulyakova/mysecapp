import { Component, computed, signal } from '@angular/core';
import { MapLocationBtn } from '../shared/map-location-btn/map-location-btn';

@Component({
  selector: 'app-company-name',
  standalone: true,
  imports: [MapLocationBtn],
  templateUrl: './company-name.html',
  styleUrl: './company-name.css'
})
export class CompanyName {
  readonly companyName = signal('«Обличчя Перемоги»');
  readonly foundedYear = signal(2022);
  readonly yearsOnMarket = computed(() => new Date().getFullYear() - this.foundedYear());
  readonly mission = signal(
    'Запрошуємо охочих долучитися до створення літопису шляху України до Перемоги. Надсилайте нам фото, відеоматеріали, спогади, реальні історії та портрети героїв. Будемо щиро вдячні за співпрацю!'
  );
  readonly officeAddress = signal('м. Київ, вул. Хрещатик, 22 (Координаційний штаб проєкту)');
  readonly values = signal([
    {
      title: 'Жива пам’ять',
      description: 'Зберігаємо кожен портрет, спогади і свідчення очевидців для майбутніх поколінь.'
    },
    {
      title: 'Повага та гідність',
      description: 'Дбайливо працюємо з кожною родинною історією, фото- та відеоархівом.'
    },
    {
      title: 'Спільний літопис',
      description: 'Об’єднуємо волонтерів, митців і небайдужих громадян заради збереження правди.'
    }
  ]);
}