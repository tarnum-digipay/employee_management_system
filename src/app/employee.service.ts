import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  storeEmployees(employees: any) {
    localStorage.setItem('employees', JSON.stringify(employees));
  }
  getEmployees() {
    let employees: any = localStorage.getItem('employees');
    return employees !== null ? JSON.parse(employees) : [];
  }
  createEmployee(newEmp: any) {
    let employees = this.getEmployees();
    employees.push(newEmp);
    this.storeEmployees(employees);
  }

  updateEmployee(id: any, updateExistingEmp: any) {
    let employees = this.getEmployees();
    let updateEmployees = employees.map((emp: any) =>
      emp.id == id ? { ...emp, ...updateExistingEmp } : emp,
    );
    this.storeEmployees(updateEmployees);
  }
  deleteEmployee(id: any) {
    let employees = this.getEmployees();
    let newEmps =employees.filter((emp: any) => emp.id !== id);
    this.storeEmployees(newEmps);
  }

  searchEmployee(value: String) {
    let employees = this.getEmployees();
    let filterEmps = employees.filter(
      (emp: any) =>
        emp.firstName == value ||
        emp.lastName == value ||
        emp.lastName == value ||
        emp.email == value ||
        emp.department == value ||
        emp.role == value,
    );
    return filterEmps.length !== 0 ? filterEmps : [];
  }
  getEmployeeById(id: any) {
    let employees = this.getEmployees();
    let findEmp = employees.find((emp: any) => {
      return emp.id == id;
    });
    return findEmp;
  }
  constructor() {}
}
