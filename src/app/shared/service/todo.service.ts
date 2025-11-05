import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Iproduct } from '../module/module';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  TODO_URL : string = `${environment.baseurl}`

  constructor(private _http : HttpClient) { }

  $product : Subject<Iproduct> = new Subject<Iproduct>()

  fetchAll():Observable<Array<Iproduct>>{
    return this._http.get<Iproduct>(this.TODO_URL)
    .pipe(
      map((obj:any)=>{
       let  postArr = []
        for (const key in obj){
        postArr.push({...obj[key],obj:key})
        }
        return postArr

      })
    )

  }

}
