import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecepcionVista } from './recepcion-vista';

describe('RecepcionVista', () => {
  let component: RecepcionVista;
  let fixture: ComponentFixture<RecepcionVista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecepcionVista],
    }).compileComponents();

    fixture = TestBed.createComponent(RecepcionVista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
