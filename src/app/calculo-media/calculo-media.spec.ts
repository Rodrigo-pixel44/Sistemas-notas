import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalculoMedia } from './calculo-media';

describe('CalculoMedia', () => {
  let component: CalculoMedia;
  let fixture: ComponentFixture<CalculoMedia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculoMedia],
    }).compileComponents();

    fixture = TestBed.createComponent(CalculoMedia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
