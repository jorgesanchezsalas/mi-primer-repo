import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicalTableComponent } from './technical-table.component';

describe('TechnicalTableComponent', () => {
  let component: TechnicalTableComponent;
  let fixture: ComponentFixture<TechnicalTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechnicalTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TechnicalTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
