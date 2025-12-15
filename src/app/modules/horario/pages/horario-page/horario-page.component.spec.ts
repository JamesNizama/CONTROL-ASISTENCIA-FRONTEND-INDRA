import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HorarioPageComponent } from './horario-page.component';

describe('HorarioPageComponent', () => {
  let component: HorarioPageComponent;
  let fixture: ComponentFixture<HorarioPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HorarioPageComponent]
    });
    fixture = TestBed.createComponent(HorarioPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
