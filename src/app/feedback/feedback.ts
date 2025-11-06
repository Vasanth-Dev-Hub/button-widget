import { Component, ViewEncapsulation } from '@angular/core';
import { FeedbackForm } from "./feedback-form/feedback-form";

@Component({
  selector: 'app-feedback',
  imports: [FeedbackForm],
  templateUrl: './feedback.html',
  styleUrl: './feedback.css',
  encapsulation: ViewEncapsulation.ShadowDom
})
export class Feedback {
isPopupOpen: boolean = false;
constructor() {}
 openPopup(){
   this.isPopupOpen = true;
 }
 closePopup(event:boolean){
   this.isPopupOpen = event;
 }
}
