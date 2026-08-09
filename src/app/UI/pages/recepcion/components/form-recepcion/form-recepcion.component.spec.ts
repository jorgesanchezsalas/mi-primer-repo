import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormRecepcionComponent } from './form-recepcion.component';

describe('FormRecepcionComponent', () => {
  let component: FormRecepcionComponent;
  let fixture: ComponentFixture<FormRecepcionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormRecepcionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormRecepcionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
