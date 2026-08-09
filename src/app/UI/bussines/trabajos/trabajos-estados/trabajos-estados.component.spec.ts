import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrabajosEstadosComponent } from './trabajos-estados.component';

describe('TrabajosEstadosComponent', () => {
  let component: TrabajosEstadosComponent;
  let fixture: ComponentFixture<TrabajosEstadosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrabajosEstadosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrabajosEstadosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
