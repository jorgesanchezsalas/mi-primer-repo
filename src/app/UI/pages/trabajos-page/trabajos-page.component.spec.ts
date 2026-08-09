import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrabajosPageComponent } from './trabajos-page.component';

describe('TrabajosPageComponent', () => {
  let component: TrabajosPageComponent;
  let fixture: ComponentFixture<TrabajosPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrabajosPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrabajosPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
