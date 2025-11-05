import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatListModule} from '@angular/material/list';
import {MatCardModule}from '@angular/material/card'
import {MatTableModule}from '@angular/material/table'
import {MatDialogModule}from '@angular/material/dialog'
import {MatButtonModule}from '@angular/material/button'
import {MatSidenavModule}from '@angular/material/sidenav'
import {MatToolbarModule}from '@angular/material/toolbar'
import {MatIconModule}from '@angular/material/icon'




let materialArr = [MatListModule,MatIconModule,MatToolbarModule,MatListModule,MatCardModule,MatTableModule,MatDialogModule,MatButtonModule,MatSidenavModule,MatSidenavModule]

@NgModule({
  declarations: [],
  imports: [
    CommonModule, ...materialArr
  ],exports : [...materialArr]
})
export class MaterialModule { }
