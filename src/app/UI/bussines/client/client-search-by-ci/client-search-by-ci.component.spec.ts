import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientSearchByCiComponent } from './client-search-by-ci.component';

describe('ClientSearchByCiComponent', () => {
  let component: ClientSearchByCiComponent;
  let fixture: ComponentFixture<ClientSearchByCiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientSearchByCiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientSearchByCiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
