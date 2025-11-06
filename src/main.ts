import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { createCustomElement } from '@angular/elements';
import { Injector } from '@angular/core';
import { Feedback } from './app/feedback/feedback';

bootstrapApplication(App, appConfig).then(
  appRef=>{
    const injector:Injector = appRef.injector

    const feedbackElement = createCustomElement(Feedback, {injector});
    customElements.define('feedback-widget',feedbackElement)
  }
).catch((err) => console.error(err));
