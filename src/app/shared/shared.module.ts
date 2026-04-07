import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CapitalizeFirstPipe } from './pipe/capitalize-first/capitalize-first.pipe';
import { ErrorComponent } from './error/error.component';



@NgModule({
  declarations: [
    CapitalizeFirstPipe,
    ErrorComponent
  ],
  imports: [
    CommonModule
  ],
  exports:[CapitalizeFirstPipe,ErrorComponent]
})
export class SharedModule { }
