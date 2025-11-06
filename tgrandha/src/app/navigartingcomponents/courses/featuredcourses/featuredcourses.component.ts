import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Course } from 'src/app/models/course';
import { CourseService } from 'src/app/service/course.service';


@Component({
  selector: 'app-featuredcourses',
  templateUrl: './featuredcourses.component.html',
  styleUrls: ['./featuredcourses.component.css']
})
export class FeaturedcoursesComponent implements OnInit {
  currentPage = 1;
  itemsPerPage = 6;
  levelFilter = 'All';
  levels = ['All', 'Beginner', 'Intermediate', 'Expert'];
  allTechnologies = ['GenAI', 'Web Development', 'App Design', 'UI | UX', 'Cloud', 'Illustration', 'Development', 'Animation'];
  filters = {
    price: { paid: false, free: false },
    basis: { code: false, lowCode: false, noCode: false },
    technologies: {} as { [key: string]: boolean }
  };
  courses: Course[] = [];

  constructor(private courseService: CourseService, private router: Router) {}

  ngOnInit(): void {
    this.allTechnologies.forEach(tech => this.filters.technologies[tech] = false);
    this.loadCourses();
  }

  loadCourses(): void {
    this.courseService.getCourses().subscribe(courses => this.courses = courses);
  }

  goToCourseDetails(courseId: string): void {
    this.router.navigate(['/course', courseId]);
  }

  getFilteredCourses(): Course[] {
    return this.courses.filter(course => {
      if (this.levelFilter !== 'All' && course.level !== this.levelFilter) return false;
      const coursePrice = course.price / 100;
      if (this.filters.price.paid && coursePrice === 0) return false;
      if (this.filters.price.free && coursePrice > 0) return false;
      const selectedTechs = Object.keys(this.filters.technologies).filter(tech => this.filters.technologies[tech]);
      if (selectedTechs.length > 0 && !selectedTechs.includes(course.category)) return false;
      return true;
    });
  }

  get paginatedCourses(): Course[] {
    const filtered = this.getFilteredCourses();
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return filtered.slice(start, start + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.getFilteredCourses().length / this.itemsPerPage);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) this.currentPage = page;
  }

  setLevelFilter(level: string): void {
    this.levelFilter = level;
    this.currentPage = 1;
  }

  resetFilters(): void {
    this.filters = {
      price: { paid: false, free: false },
      basis: { code: false, lowCode: false, noCode: false },
      technologies: {}
    };
    this.allTechnologies.forEach(tech => this.filters.technologies[tech] = false);
    this.levelFilter = 'All';
  }
}
