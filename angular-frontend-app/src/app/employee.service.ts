 import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IEmployee } from './employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {


  private baseURL="http://localhost:8080/api/v1/employees";
  constructor(private httpClient:HttpClient) { }

  getEmployeesList():Observable<IEmployee[]>{
    return this.httpClient.get<IEmployee[]>(`${this.baseURL}`);
  }

  getEmployeeById(id:number):Observable<IEmployee>{
    return this.httpClient.get<IEmployee>(`${this.baseURL}/${id}`);
  }

  createEmployee(employee: IEmployee): Observable<any>{
    return this.httpClient.post(`${this.baseURL}`, employee);

  }

  updateEmployee(id: number, employee: IEmployee): Observable<IEmployee> {
  return this.httpClient.put<IEmployee>(`${this.baseURL}/${id}`, employee);
}

  deleteEmployee(id:number):Observable<void>{
    return  this.httpClient.delete<void>(`${this.baseURL}/${id}`);
  }
  
}
