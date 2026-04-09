import { Component } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { EmployeeService } from 'src/app/employees/services/employee.service';

@Component({
  selector: 'app-employee-detail',
  templateUrl: './employee-detail.component.html',
  styleUrls: ['./employee-detail.component.css'],
  providers: [EmployeeService],
})
export class EmployeeDetailComponent {
  constructor(
    private router: Router,
    private EmployeeService: EmployeeService,
    private route: ActivatedRoute,
  ) {}
  employeeObj: any = {};
  handleBack() {
    this.router.navigate(['/employees']);
  }
  handleEdit() {
    this.router.navigate(['/employees', 'edit',this.employeeObj.id]);
  }
  ngOnInit() {
    this.route.params.subscribe((params: Params) => {
      let empId = params['id'];
      this.employeeObj = this.EmployeeService.getEmployeeById(empId);
    });
  }
}
