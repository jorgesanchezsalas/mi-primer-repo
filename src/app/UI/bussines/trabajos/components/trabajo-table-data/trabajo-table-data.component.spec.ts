import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrabajoTableDataComponent } from './trabajo-table-data.component';

describe('TrabajoTableDataComponent', () => {
  let component: TrabajoTableDataComponent;
  let fixture: ComponentFixture<TrabajoTableDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrabajoTableDataComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrabajoTableDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
