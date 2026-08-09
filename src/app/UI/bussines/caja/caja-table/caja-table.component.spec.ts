import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CajaTableComponent } from './caja-table.component';

describe('CajaTableComponent', () => {
  let component: CajaTableComponent;
  let fixture: ComponentFixture<CajaTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CajaTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CajaTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
