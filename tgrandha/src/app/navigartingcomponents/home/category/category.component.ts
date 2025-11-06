import { Component } from '@angular/core';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent {
  categories = ['Development', 'Design', 'AI'];
  selectedCategory = 'Development';

  topics = [
    { name: 'UI UX Design' },
    { name: 'Web Development' },
    { name: 'Gen AI' },
    { name: 'App Design' }
  ];
}
