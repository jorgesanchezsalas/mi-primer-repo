import { TestBed } from '@angular/core/testing';

import { DatosRecepcionService } from './datos-recepcion.service';

describe('DatosRecepcionService', () => {
  let service: DatosRecepcionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DatosRecepcionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
