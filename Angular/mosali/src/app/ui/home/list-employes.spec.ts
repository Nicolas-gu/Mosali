import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEmployes } from './list-employes';

describe('ListEmployes', () => {
  let component: ListEmployes;
  let fixture: ComponentFixture<ListEmployes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListEmployes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListEmployes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
