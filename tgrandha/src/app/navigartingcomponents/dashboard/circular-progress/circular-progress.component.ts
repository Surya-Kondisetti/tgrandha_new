import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-circular-progress',
  templateUrl: './circular-progress.component.html',
  styleUrls: ['./circular-progress.component.css']
})
export class CircularProgressComponent {
  @Input() value: number = 17;
  @Input() max: number = 500;
  @Input() size: number = 80;
  @Input() stroke: number = 6;

  get radius(): number {
    return (this.size / 2) - this.stroke;
  }

  get circumference(): number {
    return 2 * Math.PI * this.radius;
  }

  get percent(): number {
    return Math.min(this.value / this.max, 1);
  }

  get dashOffset(): number {
    return this.circumference * (1 - this.percent);
  }
}
