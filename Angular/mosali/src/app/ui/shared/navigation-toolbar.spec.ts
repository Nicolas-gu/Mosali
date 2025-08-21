import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavigationToolbar } from './navigation-toolbar';

describe('NavigationToolbar', () => {
  let component: NavigationToolbar;
  let fixture: ComponentFixture<NavigationToolbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavigationToolbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavigationToolbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
