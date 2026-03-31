import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecepcionVistaViewComponent } from './recepcion-vista-view.component';

describe('RecepcionVistaViewComponent', () => {
  let component: RecepcionVistaViewComponent;
  let fixture: ComponentFixture<RecepcionVistaViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecepcionVistaViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecepcionVistaViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
