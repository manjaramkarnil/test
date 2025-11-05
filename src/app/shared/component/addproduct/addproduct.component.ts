import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../service/todo.service';
import { Iproduct } from '../../module/module';

@Component({
  selector: 'app-addproduct',
  templateUrl: './addproduct.component.html',
  styleUrls: ['./addproduct.component.scss']
})
export class AddproductComponent implements OnInit {

addproductArr :Iproduct []= [];
  

  constructor(private _productser : TodoService) { }

  ngOnInit(): void {
    this._productser.$product.subscribe({
      next : data=>{
       if(data){
         this.addproductArr.push(data) 
        console.log(this.addproductArr);
       }
      },
      error : err =>{
        console.log(err);
        
      }
    })
  }

}
