import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrabajosViewComponent } from './trabajos-view.component';

describe('TrabajosViewComponent', () => {
  let component: TrabajosViewComponent;
  let fixture: ComponentFixture<TrabajosViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrabajosViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrabajosViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
