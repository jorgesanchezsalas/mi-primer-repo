import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClienteDatos } from './cliente-datos';

describe('ClienteDatos', () => {
  let component: ClienteDatos;
  let fixture: ComponentFixture<ClienteDatos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClienteDatos],
    }).compileComponents();

    fixture = TestBed.createComponent(ClienteDatos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
