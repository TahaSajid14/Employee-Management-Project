import { Component } from '@angular/core';
import { Api } from '../../Services/api';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Employee, EmployeeDetails } from '../../Services/dataface';

@Component({
  selector: 'app-upd-emp',
  imports: [FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './upd-emp.html',
  styleUrl: './upd-emp.css',
})
export class UpdEmp {
  id = new FormControl('');
  name = new FormControl('');
  email = new FormControl('');
  salary = new FormControl('');
  detailId = new FormControl('');
  cnic = new FormControl('');
  phone = new FormControl('');
  city = new FormControl('');

  constructor(private api: Api, private router: Router) {}

  UpdateEmployee() {
    const empId = this.id.value?.trim();
    const salary = Number(this.salary.value);
    const employeeDetails = this.buildEmployeeDetails(empId || null);

    if (!empId) {
      alert('Please enter an employee ID');
      return;
    }

    if (Number.isNaN(salary) || salary <= 0 || !employeeDetails) {
      alert('Please enter valid employee and details values');
      return;
    }

    const updatedData: Employee = {
      id: empId,
      name: this.name.value?.trim() || '',
      email: this.email.value?.trim() || '',
      salary,
      employeeDetails,
    };

    this.api.UpdateEmployee(empId, updatedData).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error updating employee', err);
        alert('Failed to update employee. Please check the console for details.');
      }
    });
  }

  private buildEmployeeDetails(employeeId: string | null): EmployeeDetails | null {
    const phone = this.phone.value?.trim() || '';
    const cnic = this.cnic.value?.trim() || '';
    const city = this.city.value?.trim() || '';

    if (!employeeId || !cnic || !city || !phone) {
      return null;
    }

    return {
      id: this.detailId.value?.trim() || null,
      employeeId,
      cnic,
      phone,
      city,
    };
  }
}
