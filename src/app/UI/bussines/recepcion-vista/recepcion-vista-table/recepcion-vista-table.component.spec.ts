import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecepcionVistaTableComponent } from './recepcion-vista-table.component';

describe('RecepcionVistaTableComponent', () => {
  let component: RecepcionVistaTableComponent;
  let fixture: ComponentFixture<RecepcionVistaTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecepcionVistaTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecepcionVistaTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
