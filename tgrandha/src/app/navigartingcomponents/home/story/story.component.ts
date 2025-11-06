import { Component, OnInit } from '@angular/core';
import { StoryService } from 'src/app/services/story.service';


@Component({
  selector: 'app-story',
  templateUrl: './story.component.html',
  styleUrls: ['./story.component.css']
})
export class StoryComponent implements OnInit {
  stories: any[] = [];
  currentIndex = 0;

  constructor(private storyService: StoryService) {}

  ngOnInit(): void {
    this.storyService.getStories().subscribe(data => {
      this.stories = data;
    });
  }

  get visibleStories() {
    return this.stories.slice(this.currentIndex, this.currentIndex + 3);
  }

  next() {
    if (this.currentIndex + 3 < this.stories.length) {
      this.currentIndex++;
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }
}
