import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeaturedcoursesComponent } from './featuredcourses.component';

describe('FeaturedcoursesComponent', () => {
  let component: FeaturedcoursesComponent;
  let fixture: ComponentFixture<FeaturedcoursesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FeaturedcoursesComponent]
    });
    fixture = TestBed.createComponent(FeaturedcoursesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
