import { TestBed } from '@angular/core/testing';

import { JustificacionAprobacionService } from './justificacion-aprobacion.service';

describe('JustificacionAprobacionService', () => {
  let service: JustificacionAprobacionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JustificacionAprobacionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
