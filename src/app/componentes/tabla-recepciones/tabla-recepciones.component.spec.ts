import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablaRecepcionesComponent } from './tabla-recepciones.component';

describe('TablaRecepcionesComponent', () => {
  let component: TablaRecepcionesComponent;
  let fixture: ComponentFixture<TablaRecepcionesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablaRecepcionesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TablaRecepcionesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
