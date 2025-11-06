import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  onSubmit(event: Event) {
    event.preventDefault();
    alert('Demo request submitted!');
  }
}
