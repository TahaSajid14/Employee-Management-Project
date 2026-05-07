import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Api } from '../../Services/api';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CreateEmployeeDetails, CreateEmployeePayload, Employee } from '../../Services/dataface';
import { finalize, timeout } from 'rxjs';

@Component({
  selector: 'app-mainpage',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './mainpage.html',
  styleUrl: './mainpage.css',
})
export class Mainpage {
  employee: Employee[] = [];
  selectedEmployee: Employee | null = null;
  isLoadingDetails = false;
  name = new FormControl('');
  email = new FormControl('');
  salary = new FormControl('');
  cnic = new FormControl('');
  phone = new FormControl('');
  city = new FormControl('');

  constructor(
    private api: Api,
    private router: Router,
  ) {}

  GetEmployees() {
    this.api.GetAllEmployees()
      .subscribe({
        next: (data) => {
          this.employee = data;
        },
        error: (err) => {
          console.error('Error loading employees', err);
          alert('Unable to load employees');
        },
      });
  }

  AddEmployee() {
    const details = this.buildEmployeeDetails();
    const data: CreateEmployeePayload = {
      id: null,
      name: this.name.value || '',
      email: this.email.value || '',
      salary: Number(this.salary.value),
      employeeDetails: details,
    };

    if (!data.name || !data.email || !data.salary || !details) {
      alert('Please fill all employee and details fields');
      return;
    }

    this.api.AddEmployee(data).subscribe({
      next: () => {
        this.resetForm();
        this.GetEmployees();
      },
      error: (err) => console.log('error', err),
    });
  }

  ViewEmployee(emp: Employee) {
    if (!emp.id) {
      alert('Employee ID is missing');
      return;
    }

    this.selectedEmployee = emp;

    if (emp.employeeDetails) {
      this.isLoadingDetails = false;
      return;
    }

    this.isLoadingDetails = true;
    this.api.GetEmployeeDetails(emp.id)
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

  GoDeleteEmployee() {
    this.router.navigate(['/delete-employee']);
  }

  GoUpdateEmployee() {
    this.router.navigate(['/update-employee']);
  }

  private buildEmployeeDetails(): CreateEmployeeDetails | null {
    const phone = this.phone.value?.trim() || '';
    const cnic = this.cnic.value?.trim() || '';
    const city = this.city.value?.trim() || '';

    if (!cnic || !city || !phone) {
      return null;
    }

    return {
      cnic,
      phone,
      city,
    };
  }

  private resetForm() {
    this.name.setValue('');
    this.email.setValue('');
    this.salary.setValue('');
    this.cnic.setValue('');
    this.phone.setValue('');
    this.city.setValue('');
  }
}
