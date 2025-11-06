import { Component } from '@angular/core';
import { FaqService } from 'src/app/services/faq.service';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FaqComponent {
 faqs: any[] = [];
  newFAQ = { question: '', answer: '', open: false };

  constructor(private faqService: FaqService) {}

  ngOnInit(): void {
    this.loadFAQs();
  }

  loadFAQs(): void {
    this.faqService.getFAQs().subscribe(data => {
      this.faqs = data;
    });
  }

  toggleFAQ(index: number): void {
    this.faqs[index].open = !this.faqs[index].open;
  }

  addFAQ(): void {
    this.faqService.createFAQ(this.newFAQ).subscribe(() => {
      this.loadFAQs(); // Reload FAQs after adding a new one
      this.newFAQ = { question: '', answer: '', open: false }; // Reset the form
    });
  }
}
