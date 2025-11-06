import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-course-lis',
  templateUrl: './course-lis.component.html',
  styleUrls: ['./course-lis.component.css']
})
export class CourseLisComponent {
  @Input() enrolledCourses: any[] = [];
}
