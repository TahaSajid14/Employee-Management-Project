import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CreateEmployeePayload, Employee } from './dataface';

@Injectable({
  providedIn: 'root',
})
export class Api {
Api = 'https://localhost:7000/api/Employee'

  constructor(private ApiService : HttpClient) {}
 
  GetAllEmployees(){
 return this.ApiService.get<Employee[]>(this.Api);
  }

  AddEmployee(data : CreateEmployeePayload ){
    return this.ApiService.post<Employee>(this.Api, data);
  }
  UpdateEmployee(id : string, data : Employee){
    return this.ApiService.put<Employee>(`${this.Api}/${id}`, data);
  }
  DeleteEmployee(id : string){
    return this.ApiService.delete<Employee>(`${this.Api}/${id}`);
  }
  GetEmployeeDetails(id : string){
    return this.ApiService.get<Employee>(`${this.Api}/${id}`);
  }
}
