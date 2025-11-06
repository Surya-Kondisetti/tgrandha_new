import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurlearningComponent } from './ourlearning.component';

describe('OurlearningComponent', () => {
  let component: OurlearningComponent;
  let fixture: ComponentFixture<OurlearningComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OurlearningComponent]
    });
    fixture = TestBed.createComponent(OurlearningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
