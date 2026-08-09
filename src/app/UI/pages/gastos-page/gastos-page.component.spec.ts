import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GastosPageComponent } from './gastos-page.component';

describe('GastosPageComponent', () => {
  let component: GastosPageComponent;
  let fixture: ComponentFixture<GastosPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GastosPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GastosPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
