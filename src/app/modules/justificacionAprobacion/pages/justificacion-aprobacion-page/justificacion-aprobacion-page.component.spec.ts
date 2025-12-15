import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JustificacionAprobacionPageComponent } from './justificacion-aprobacion-page.component';

describe('JustificacionAprobacionPageComponent', () => {
  let component: JustificacionAprobacionPageComponent;
  let fixture: ComponentFixture<JustificacionAprobacionPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [JustificacionAprobacionPageComponent]
    });
    fixture = TestBed.createComponent(JustificacionAprobacionPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
