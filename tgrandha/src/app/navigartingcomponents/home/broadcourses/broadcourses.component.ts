import { Component, OnInit } from '@angular/core';
import { Course } from 'src/app/models/course';
import { CourseService } from 'src/app/service/course.service';

@Component({
  selector: 'app-broadcourses',
  templateUrl: './broadcourses.component.html',
  styleUrls: ['./broadcourses.component.css']
})
export class BroadcoursesComponent implements OnInit {

  categories = ['All Categories', 'Web Development', 'Illustration', 'GenAI'];
  selectedCategory = 'All Categories';
  courses: Course[] = [];

  rowsToShow = 2; // Initially show 1 row
  coursesPerRow = 4;

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.courseService.getCourses().subscribe(courses => {
      this.courses = courses;
    });
  }

  get filteredCourses(): Course[] {
    const filtered = this.selectedCategory === 'All Categories'
      ? this.courses
      : this.courses.filter(course => course.category === this.selectedCategory);
    return filtered.slice(0, this.rowsToShow * this.coursesPerRow);
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.rowsToShow = 1; // Reset to 1 row on category change
  }

  exploreMore(): void {
    this.rowsToShow += 2; // Add 2 more rows on each click
  }
}


