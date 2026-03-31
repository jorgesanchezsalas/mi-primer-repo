import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientSearchTable } from './client-search-table';

describe('ClientSearchTable', () => {
  let component: ClientSearchTable;
  let fixture: ComponentFixture<ClientSearchTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientSearchTable],
    }).compileComponents();

    fixture = TestBed.createComponent(ClientSearchTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
