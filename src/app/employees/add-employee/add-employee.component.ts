import { Component } from '@angular/core';
import { Departments, NEW_EMP_STEPS } from '../../utils';
import {
  FormBuilder,
  Validators,
} from '@angular/forms';
import { EmployeeService } from '../services/employee.service';
import { ActivatedRoute, Params, Router } from '@angular/router';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.css'],
})
export class AddEmployeeComponent {
  departments = Departments;
  steps = NEW_EMP_STEPS;
  currentStep = 1;
  employeeId: any = null;
  personalDetailsGroup: any;
  jobRoleGroup: any;
  constructor(
    private emp_fb: FormBuilder,
    private EmployeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  empFormBuilder = this.emp_fb.group({
    personalDetails: this.emp_fb.group({
      firstName: [
        '',
        [Validators.required, Validators.minLength, Validators.maxLength],
      ],
      lastName: [
        '',
        [Validators.required, Validators.minLength, Validators.maxLength],
      ],
      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.pattern,
          Validators.minLength,
          Validators.maxLength,
        ],
      ],
    }),
    jobRole: this.emp_fb.group({
      department: ['', [Validators.required]],
      role: [
        '',
        [Validators.required, Validators.minLength, Validators.maxLength],
      ],
      startDate: ['', [Validators.required, Validators.pattern]],
    }),
  });

  handleNext() {
    if (this.currentStep !== this.steps.REVIEW) {
      this.currentStep = this.currentStep + 1;
    }
  }
  handleBack() {
    if (this.currentStep !== this.steps.PERSONAL_DETAILS) {
      this.currentStep = this.currentStep - 1;
    }
  }

  handleSubmit(form: any) {
    if (form.get('personalDetails')?.valid && form.get('jobRole')?.valid) {
      const newEmp = {
        id: this.employeeId ? this.employeeId :  Date.now(),
        ...form.value.personalDetails,
        ...form.value.jobRole,
      };
      if (this.employeeId && this.employeeId !== undefined) {
        this.EmployeeService.updateEmployee(this.employeeId, newEmp);
      } else {
        this.EmployeeService.createEmployee(newEmp);
      }
      this.router.navigate(['/employees', newEmp.id]);
    }
  }
  isContinue() {
    return (
      (this.currentStep === this.steps.PERSONAL_DETAILS &&
        this.empFormBuilder.get('personalDetails')?.invalid) ||
      (this.currentStep === this.steps.REVIEW &&
        this.empFormBuilder.get('jobRole')?.invalid)
    );
  }
  handleCancel() {
    this.router.navigate(['/employees']);
  }
  ngOnInit() {
    this.route.params.subscribe((params: Params) => {
      this.employeeId = params['id'];
      this.personalDetailsGroup = this.empFormBuilder.get('personalDetails');
      this.jobRoleGroup = this.empFormBuilder.get('jobRole');
      if (this.employeeId) {
        let existingEmp = this.EmployeeService.getEmployeeById(this.employeeId);
        this.empFormBuilder.get('personalDetails')?.patchValue({
          firstName: existingEmp.firstName || '',
          lastName: existingEmp.lastName || '',
          email: existingEmp.email || '',
        });
        this.empFormBuilder.get('jobRole')?.patchValue({
          department: existingEmp.department || '',
          role: existingEmp.role || '',
          startDate: existingEmp.startDate || '',
        });
      }
    });
  }
}
