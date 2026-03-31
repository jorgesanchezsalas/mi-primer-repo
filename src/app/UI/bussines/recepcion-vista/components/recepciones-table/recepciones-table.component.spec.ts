import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecepcionesTableComponent } from './recepciones-table.component';

describe('RecepcionesTableComponent', () => {
  let component: RecepcionesTableComponent;
  let fixture: ComponentFixture<RecepcionesTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecepcionesTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecepcionesTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
