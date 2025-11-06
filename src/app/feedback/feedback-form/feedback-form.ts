import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Service } from '../../service';

@Component({
  selector: 'app-feedback-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './feedback-form.html',
  styleUrl: './feedback-form.css',
})
export class FeedbackForm {
feedbackForm: FormGroup;
  @Input() isPopupOpen!: boolean;
  @Output() closePopupEvent = new EventEmitter<boolean>();
  successMessage: string = "";
  errorMessage: string = "";

  constructor(private fb: FormBuilder, private cdr: ChangeDetectorRef, private service: Service) {
    this.feedbackForm = this.fb.group({
      name: [null],
      rating: [null, Validators.required],
      message: [null, Validators.required]
    });
  }

  closePopup() {
    this.isPopupOpen = false;
    this.closePopupEvent.emit(false);
    this.feedbackForm.reset();
    this.successMessage = "";
    this.errorMessage = "";
  }

  save() {
    if (this.feedbackForm.valid) {
      this.service.updateFeedback(this.feedbackForm.value).subscribe(
        response => {
          console.log('Feedback submitted successfully:', response);
          this.successMessage = 'Thank you for your feedback!';
          this.closePopup();
        },
        error => {
          console.error('Error submitting feedback:', error);
          this.errorMessage = 'There was an error submitting your feedback. Please try again later.';
          this.cdr.detectChanges();
          setTimeout(() => {
            this.errorMessage = "";
            this.cdr.detectChanges();
          }, 2000);
        }
      );
    }
  }
}
