import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Api } from '../../Services/api';
import { Employee } from '../../Services/dataface';
import { finalize, timeout } from 'rxjs';

@Component({
  selector: 'app-detailspage',
  imports: [CommonModule, RouterLink],
  templateUrl: './detailspage.html',
  styleUrl: './detailspage.css',
})
export class Detailspage implements OnInit {
  employees: Employee[] = [];
  selectedEmployee: Employee | null = null;
  isLoadingDetails = false;

  constructor(private api: Api) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.api.GetAllEmployees()
      .pipe(timeout(10000))
      .subscribe({
        next: (data) => {
          this.employees = data;
        },
        error: (err) => {
          console.error('Error loading employees', err);
          alert('Unable to load employees');
        },
      });
  }

  viewEmployee(employee: Employee): void {
    if (!employee.id) {
      alert('Employee ID is missing');
      return;
    }

    this.selectedEmployee = employee;

    if (employee.employeeDetails) {
      this.isLoadingDetails = false;
      return;
    }

    this.isLoadingDetails = true;
    this.api.GetEmployeeDetails(employee.id)
      .pipe(
        timeout(10000),
        finalize(() => {
          this.isLoadingDetails = false;
        }),
      )
      .subscribe({
        next: (data) => {
          this.selectedEmployee = data;
        },
        error: (err) => {
          console.error('Error loading employee details', err);
        },
      });
  }
}
