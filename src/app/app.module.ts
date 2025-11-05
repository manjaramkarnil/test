import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule} from '@angular/common/http';
import { TodoComponent } from './shared/component/todo/todo.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'
import { MaterialModule } from './shared/module/material/material.module';
import { DetailComponent } from './shared/component/detail/detail.component';
import { AddproductComponent } from './shared/component/addproduct/addproduct.component';

@NgModule({
  declarations: [
    AppComponent,
    TodoComponent,
    DetailComponent,
    AddproductComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    BrowserAnimationsModule,
    MaterialModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
