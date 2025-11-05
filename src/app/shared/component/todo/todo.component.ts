import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../service/todo.service';
import { Iproduct } from '../../module/module';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { DetailComponent } from '../detail/detail.component';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {
productArr !:Array<Iproduct> 

  constructor(private _todoser : TodoService, private _matdilog : MatDialog) { }

  ngOnInit(): void {
    this.fetchAll()
   
  }
  fetchAll(){
     this._todoser.fetchAll().subscribe({
      next : data =>{
        this.productArr = data
        console.log(this.productArr);
        
      },error: err =>{
        console.log(err);

        
      }
    })
  }
  Ondetail(pro : Iproduct){
    let config = new MatDialogConfig;
    config.width =  '900px';
    config.height = '600px';
    config.data = pro;
    this._matdilog.open(DetailComponent,config)



  }

}
