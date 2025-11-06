import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BroadcoursesComponent } from './broadcourses.component';

describe('BroadcoursesComponent', () => {
  let component: BroadcoursesComponent;
  let fixture: ComponentFixture<BroadcoursesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BroadcoursesComponent]
    });
    fixture = TestBed.createComponent(BroadcoursesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
