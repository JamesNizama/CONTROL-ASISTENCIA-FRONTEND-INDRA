import { TestBed } from '@angular/core/testing';

import { JustificacionSolicitudService } from './justificacion-solicitud.service';

describe('JustificacionSolicitudService', () => {
  let service: JustificacionSolicitudService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JustificacionSolicitudService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
