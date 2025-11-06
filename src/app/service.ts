import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Service {
  
  url = "reqres.in/api/users";

  constructor(private http: HttpClient) {}
  
  updateFeedback(data: any) {
    return this.http.post(this.url, data);
  }
}
