import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReparacionFormComponent } from './reparacion-form.component';

describe('ReparacionFormComponent', () => {
  let component: ReparacionFormComponent;
  let fixture: ComponentFixture<ReparacionFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReparacionFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReparacionFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
