import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FreelearningComponent } from './freelearning.component';

describe('FreelearningComponent', () => {
  let component: FreelearningComponent;
  let fixture: ComponentFixture<FreelearningComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FreelearningComponent]
    });
    fixture = TestBed.createComponent(FreelearningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
