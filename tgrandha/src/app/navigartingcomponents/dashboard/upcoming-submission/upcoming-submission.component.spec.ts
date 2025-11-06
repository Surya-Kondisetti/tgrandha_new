import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpcomingSubmissionComponent } from './upcoming-submission.component';

describe('UpcomingSubmissionComponent', () => {
  let component: UpcomingSubmissionComponent;
  let fixture: ComponentFixture<UpcomingSubmissionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UpcomingSubmissionComponent]
    });
    fixture = TestBed.createComponent(UpcomingSubmissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
