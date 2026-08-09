import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicalViewComponent } from './technical-view.component';

describe('TechnicalViewComponent', () => {
  let component: TechnicalViewComponent;
  let fixture: ComponentFixture<TechnicalViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechnicalViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TechnicalViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
