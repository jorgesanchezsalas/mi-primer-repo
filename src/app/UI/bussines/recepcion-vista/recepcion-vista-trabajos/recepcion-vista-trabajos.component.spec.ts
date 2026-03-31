import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecepcionVistaTrabajosComponent } from './recepcion-vista-trabajos.component';

describe('RecepcionVistaTrabajosComponent', () => {
  let component: RecepcionVistaTrabajosComponent;
  let fixture: ComponentFixture<RecepcionVistaTrabajosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecepcionVistaTrabajosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecepcionVistaTrabajosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
