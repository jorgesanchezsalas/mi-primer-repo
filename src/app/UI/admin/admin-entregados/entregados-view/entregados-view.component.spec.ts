import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntregadosViewComponent } from './entregados-view.component';

describe('EntregadosViewComponent', () => {
  let component: EntregadosViewComponent;
  let fixture: ComponentFixture<EntregadosViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntregadosViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EntregadosViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
