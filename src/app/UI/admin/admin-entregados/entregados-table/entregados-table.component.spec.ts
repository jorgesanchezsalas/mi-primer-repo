import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntregadosTableComponent } from './entregados-table.component';

describe('EntregadosTableComponent', () => {
  let component: EntregadosTableComponent;
  let fixture: ComponentFixture<EntregadosTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntregadosTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EntregadosTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
