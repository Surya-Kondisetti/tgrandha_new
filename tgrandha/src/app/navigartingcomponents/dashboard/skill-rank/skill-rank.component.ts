import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skill-rank',
  templateUrl: './skill-rank.component.html',
  styleUrls: ['./skill-rank.component.css']
})
export class SkillRankComponent {
  @Input() skillPoints: number = 0;
  @Input() skillBadges: number = 0;
  value: number = 17;
  max: number = 500;
  size: number = 120;
  stroke: number = 6;

  get radius(): number {
    return (this.size / 2) - this.stroke;
  }

  get circumference(): number {
    return 2 * Math.PI * this.radius;
  }

  get percent(): number {
    return Math.min(this.skillPoints / this.max, 1);
  }

  get dashOffset(): number {
    return this.circumference * (1 - this.percent);
  }
}
