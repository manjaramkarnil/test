import { Component, Inject, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproduct } from '../../module/module';
import { TodoService } from '../../service/todo.service';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss']
})
export class DetailComponent implements OnInit {

detailProduct !:Iproduct []
private _router  = inject(Router)
private _route = inject(ActivatedRoute)
private _productserv = inject(TodoService)
  constructor( @Inject(MAT_DIALOG_DATA) public _product : any  ,private _dilogref : MatDialogRef<DetailComponent>) { }

  ngOnInit(): void {
 this.detailProduct = this._product

  }
  AddProduct(product: Iproduct){
    this._productserv.$product.next(product)


  }

}
