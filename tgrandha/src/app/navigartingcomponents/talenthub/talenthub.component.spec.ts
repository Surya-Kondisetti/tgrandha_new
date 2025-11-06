import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TalenthubComponent } from './talenthub.component';

describe('TalenthubComponent', () => {
  let component: TalenthubComponent;
  let fixture: ComponentFixture<TalenthubComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TalenthubComponent]
    });
    fixture = TestBed.createComponent(TalenthubComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
