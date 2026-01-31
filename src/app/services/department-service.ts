import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DepartmentService {
  
  private departmentsUrl = 'https://node-deployment-project.onrender.com/departments';

  constructor(private http: HttpClient) {}

  getDepartments(): Observable<any> {
    return this.http.get(this.departmentsUrl);
  }
}
