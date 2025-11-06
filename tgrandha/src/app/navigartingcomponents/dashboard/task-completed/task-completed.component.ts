import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-task-completed',
  templateUrl: './task-completed.component.html',
  styleUrls: ['./task-completed.component.css']
})
export class TaskCompletedComponent {
  @Input() taskSubmissions: any[] = [];

  get chartData() {
    const monthlyTasks = this.taskSubmissions.filter(task => {
      const taskDate = new Date(task.submissionDate);
      return taskDate.getMonth() === new Date().getMonth();
    });
    return [
      { label: 'Jan', value: monthlyTasks.length },
      { label: 'Feb', value: 13 },
      { label: 'Mar', value: 21 },
      { label: 'Apr', value: 19 },
      { label: 'May', value: 17 },
      { label: 'Jun', value: 15 }
    ];
  }

  maxValue: number = 25;
  hoveredIndex: number | null = null;
}
