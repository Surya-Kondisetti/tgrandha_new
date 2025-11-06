import { Component } from '@angular/core';

@Component({
  selector: 'app-banner1',
  templateUrl: './banner1.component.html',
  styleUrls: ['./banner1.component.css']
})
export class Banner1Component {
  cards: { title: string, imageUrl: string }[] = [
    { title: "Introduction to Programming", imageUrl: "https://via.placeholder.com/200x300?text=Programming" },
    { title: "Advanced Data Science", imageUrl: "https://via.placeholder.com/200x300?text=Data+Science" },
    { title: "Web Development Basics", imageUrl: "https://via.placeholder.com/200x300?text=Web+Dev" },
    { title: "Introduction to Programming", imageUrl: "https://via.placeholder.com/200x300?text=Programming" },
    { title: "Advanced Data Science", imageUrl: "https://via.placeholder.com/200x300?text=Data+Science" },
    { title: "Web Development Basics", imageUrl: "https://via.placeholder.com/200x300?text=Web+Dev" },
    { title: "Introduction to Programming", imageUrl: "https://via.placeholder.com/200x300?text=Programming" },
    { title: "Advanced Data Science", imageUrl: "https://via.placeholder.com/200x300?text=Data+Science" },
    { title: "Web Development Basics", imageUrl: "https://via.placeholder.com/200x300?text=Web+Dev" }
  ];

  getCardClass(index: number): string {
    const classMap: { [key: number]: string } = {
      0: 'card-1',
      1: 'card-2',
      2: 'card-3',
      3: 'card-4',
      4: 'card-5'
    };
    const modIndex = index % 5;
    return classMap[modIndex] || '';
  }
}
