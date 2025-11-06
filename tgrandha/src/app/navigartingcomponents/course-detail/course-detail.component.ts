import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Course } from 'src/app/models/course';
import { CourseService } from 'src/app/service/course.service';

declare var Razorpay: any;

@Component({
  selector: 'app-course-detail',
  templateUrl: './course-detail.component.html',
  styleUrls: ['./course-detail.component.css']
})
export class CourseDetailComponent implements OnInit {
  course: Course | undefined;
  selectedContent: { title: string; content?: string; videoUrl?: string } | null = null;
  purchased: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private courseService: CourseService
  ) {}

  ngOnInit(): void {
    const courseId = this.route.snapshot.paramMap.get('id');
    if (courseId) {
      this.loadCourse(courseId);
    }
  }

  loadCourse(courseId: string): void {
    this.courseService.getCourseById(courseId).subscribe(course => {
      this.course = course;
      if (course.curriculum && course.curriculum.length > 0) {
        this.selectedContent = course.curriculum[0]; // Free intro video
      }
    });
  }

  showContent(
    item: { title: string; content?: string; videoUrl?: string },
    index: number
  ): void {
    if (index === 0 || this.purchased) {
      this.selectedContent = item;
    } else {
      alert('Please purchase the course to watch this content.');
    }
  }

  buyNow(): void {
    if (!this.course) return;

    const options = {
      key: 'rzp_test_QW9CPurTsj7WVe', // Your Razorpay test/live API key
      amount: this.course.price * 100, // Convert to paise
      currency: 'INR',
      name: this.course.title,
      description: this.course.description,
      image: this.course.image,
      handler: (response: any) => {
        alert('Payment Successful. Payment ID: ' + response.razorpay_payment_id);
        this.purchased = true;
        // TODO: You can call your backend here to verify payment & unlock content permanently
      },
      prefill: {
        email: '',
        contact: ''
      },
      notes: {
        course_id: this.course._id
      },
      theme: {
        color: '#3399cc'
      }
    };

    const rzp = new Razorpay(options);
    rzp.open();
  }
}
