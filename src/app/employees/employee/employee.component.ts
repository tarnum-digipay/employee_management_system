import { Component } from '@angular/core';
import { EmployeeService } from '../../employee.service';
import { Router } from '@angular/router';
import { EmployeesData } from '../../utils';
import { FormControl } from '@angular/forms';
// import { EmployeeCardComponent } from '../components/employee-card/employee-card.component';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css'],
})
export class EmployeeComponent {
  searchTerm: any = new FormControl();

  constructor(
    private EmployeeService: EmployeeService,
    private router: Router,
  ) {}
  employees: any = null;
  totalEmployees: number = 0;
  handleAddOrEditEmployee(id?: any) {
    this.router.navigate(
      id ? ['/employees','edit',id ] : ['/employees', 'new'],
    );
  }
  handleDeleteEmployee(id: any) {
    this.EmployeeService.deleteEmployee(id);
    let persistData = (this.employees = this.EmployeeService.getEmployees());
    this.employees =
      persistData.length === 0
        ? this.EmployeeService.storeEmployees(EmployeesData)
        : persistData;
    this.totalEmployees = this?.employees.length;

  }
  handleMoveToDetails(id: number) {
    this.router.navigate(['/employees', id]);
  }
  handleSearch(searchControl: any) {
    let value = searchControl.value.toLowerCase();
    if (value !== '') {
      let filteredData = this.EmployeeService.searchEmployee(value);
      this.employees = filteredData;
      this.totalEmployees = this?.employees.length;
    } else {
      this.employees = this.EmployeeService.getEmployees();
      this.totalEmployees = this?.employees.length;
    }
  }
  ngOnInit() {
    let persistData = (this.employees = this.EmployeeService.getEmployees());
    this.employees =
      persistData.length === 0
        ? this.EmployeeService.storeEmployees(EmployeesData)
        : persistData;
    this.totalEmployees = this?.employees.length;
  }
}

