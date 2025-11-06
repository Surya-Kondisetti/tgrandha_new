import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillRankComponent } from './skill-rank.component';

describe('SkillRankComponent', () => {
  let component: SkillRankComponent;
  let fixture: ComponentFixture<SkillRankComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SkillRankComponent]
    });
    fixture = TestBed.createComponent(SkillRankComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
