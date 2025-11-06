import { TestBed } from '@angular/core/testing';

import { FreeCourseService } from './free-course.service';

describe('FreeCourseService', () => {
  let service: FreeCourseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FreeCourseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
