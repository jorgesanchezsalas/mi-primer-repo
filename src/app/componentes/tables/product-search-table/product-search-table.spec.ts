import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductSearchTable } from './product-search-table';

describe('ProductSearchTable', () => {
  let component: ProductSearchTable;
  let fixture: ComponentFixture<ProductSearchTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductSearchTable],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductSearchTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
