import { Component, HostListener, OnInit } from '@angular/core';
import { FreeCourse } from 'src/app/models/free-course';
import { FreeCourseService } from 'src/app/services/free-course.service';


@Component({
  selector: 'app-freelearning',
  templateUrl: './freelearning.component.html',
  styleUrls: ['./freelearning.component.css']
})
export class FreelearningComponent implements OnInit {
  visibleStart = 0;
  visibleCount = 4;
  courses: FreeCourse[] = [];

  constructor(private freeCourseService: FreeCourseService) {}

  ngOnInit(): void {
    this.fetchFreeCourses();
    this.updateVisibleCount();
  }

  fetchFreeCourses(): void {
    this.freeCourseService.getFreeCourses().subscribe(
      (data: FreeCourse[]) => {
        this.courses = data;
        this.updateVisibleCount();
      },
      (error) => console.error('Error fetching free courses:', error)
    );
  }

  @HostListener('window:resize', ['$event'])
  onResize(): void {
    this.updateVisibleCount();
  }

  updateVisibleCount(): void {
    const screenWidth = window.innerWidth;
    if (screenWidth >= 1200) this.visibleCount = 4;
    else if (screenWidth >= 900) this.visibleCount = 3;
    else if (screenWidth >= 600) this.visibleCount = 2;
    else this.visibleCount = 1;
    if (this.visibleStart + this.visibleCount > this.courses.length) this.visibleStart = Math.max(0, this.courses.length - this.visibleCount);
  }

  next(): void {
    if (this.visibleStart + this.visibleCount < this.courses.length) this.visibleStart++;
  }

  prev(): void {
    if (this.visibleStart > 0) this.visibleStart--;
  }

  get visibleCourses(): FreeCourse[] {
    return this.courses.slice(this.visibleStart, this.visibleStart + this.visibleCount);
  }

  getStars(rating: number): string[] {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return [...Array(full).fill('full'), ...Array(half).fill('half'), ...Array(empty).fill('empty')];
  }
}
