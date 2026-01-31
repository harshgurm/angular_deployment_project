import { Component, inject } from '@angular/core';
import { DepartmentService } from './services/department-service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [ AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  private departmentService = inject(DepartmentService);
  departments$ = this.departmentService.getDepartments();
}
