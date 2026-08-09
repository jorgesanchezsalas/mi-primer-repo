import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminEntregadosComponent } from './admin-entregados.component';

describe('AdminEntregadosComponent', () => {
  let component: AdminEntregadosComponent;
  let fixture: ComponentFixture<AdminEntregadosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminEntregadosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminEntregadosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
