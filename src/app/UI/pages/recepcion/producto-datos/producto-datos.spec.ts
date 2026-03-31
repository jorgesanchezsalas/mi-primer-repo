import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductoDatos } from './producto-datos';

describe('ProductoDatos', () => {
  let component: ProductoDatos;
  let fixture: ComponentFixture<ProductoDatos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductoDatos],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductoDatos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
