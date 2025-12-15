import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JustificacionSolicitudPageComponent } from './justificacion-solicitud-page.component';

describe('JustificacionSolicitudPageComponent', () => {
  let component: JustificacionSolicitudPageComponent;
  let fixture: ComponentFixture<JustificacionSolicitudPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [JustificacionSolicitudPageComponent]
    });
    fixture = TestBed.createComponent(JustificacionSolicitudPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
