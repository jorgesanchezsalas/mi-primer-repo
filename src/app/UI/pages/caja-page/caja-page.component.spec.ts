import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CajaPageComponent } from './caja-page.component';

describe('CajaPageComponent', () => {
  let component: CajaPageComponent;
  let fixture: ComponentFixture<CajaPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CajaPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CajaPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
