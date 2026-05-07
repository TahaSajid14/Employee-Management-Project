import { Component } from '@angular/core';
import { Api } from '../../Services/api';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-delete-emp',
  imports: [FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './delete-emp.html',
  styleUrl: './delete-emp.css',
})
export class DeleteEmp {
  constructor(private api: Api, private router: Router) {}

  id = new FormControl('');

  DeleteEmployee() {
    const empId = this.id.value?.trim();

    if (!empId) {
      alert('Please enter an employee ID');
      return;
    }

    this.api.DeleteEmployee(empId).subscribe({
      next: () => {
        alert('Employee deleted successfully');
        this.id.setValue('');
        this.router.navigate(['/']);
      },
      error: () => {
        alert('Error deleting employee');
      }
    });
  }
}
