import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmployeeIdGuard implements CanActivate {
  constructor(private router: Router) {}
  isValidId(id: number) {
    return !isNaN(Number(id)) && Number(id) > 0;
  }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    let employeeId = route.params['id'];
    if (employeeId && this.isValidId(employeeId)) {
      return true;
    } else {
      this.router.navigate(['/']);
      return false;
    }
  }
}
