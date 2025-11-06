import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseLisComponent } from './course-lis.component';

describe('CourseLisComponent', () => {
  let component: CourseLisComponent;
  let fixture: ComponentFixture<CourseLisComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CourseLisComponent]
    });
    fixture = TestBed.createComponent(CourseLisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
