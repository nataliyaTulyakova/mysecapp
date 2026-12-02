import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapLocationBtn } from './map-location-btn';

describe('MapLocationBtn', () => {
  let component: MapLocationBtn;
  let fixture: ComponentFixture<MapLocationBtn>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapLocationBtn],
    }).compileComponents();

    fixture = TestBed.createComponent(MapLocationBtn);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
