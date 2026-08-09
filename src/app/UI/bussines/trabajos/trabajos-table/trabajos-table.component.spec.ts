import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrabajosTableComponent } from './trabajos-table.component';

describe('TrabajosTableComponent', () => {
  let component: TrabajosTableComponent;
  let fixture: ComponentFixture<TrabajosTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrabajosTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrabajosTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
