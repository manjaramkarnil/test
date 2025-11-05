import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TodoComponent } from './shared/component/todo/todo.component';
import { AddproductComponent } from './shared/component/addproduct/addproduct.component';

const routes: Routes = [
  {path : 'product', component : TodoComponent},
  {path : 'addproduct',component : AddproductComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
