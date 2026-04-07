import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavbarModule } from './navbar/navbar.module';

const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./navbar/navbar.module').then((m) => m.NavbarModule),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes),NavbarModule],
  exports: [RouterModule],
})
export class AppRoutingModule {}
