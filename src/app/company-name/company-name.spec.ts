import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyName } from './company-name';

describe('CompanyName', () => {
  let component: CompanyName;
  let fixture: ComponentFixture<CompanyName>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyName],
    }).compileComponents();

    fixture = TestBed.createComponent(CompanyName);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
