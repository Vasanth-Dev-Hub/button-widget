import { Component, signal } from '@angular/core';
import { Feedback } from "./feedback/feedback";

@Component({
  selector: 'app-root',
  imports: [Feedback],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('feedback-widget');
}
