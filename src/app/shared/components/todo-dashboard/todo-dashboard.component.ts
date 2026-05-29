import { Component } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { SnackBarService } from '../../service/snackBar';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent {

  editObj!: Itodo;
  constructor(private _snackBar: SnackBarService) { }
  todoArr: Array<Itodo> = [

    {
      id: 1,
      movieName: 'Inception',
      genre: 'Sci-Fi',
      rating: 9,
      releaseYear: 2010,
      isWatched: true
    },
    {
      id: 2,
      movieName: 'Avengers Endgame',
      genre: 'Action',
      rating: 8,
      releaseYear: 2019,
      isWatched: true
    },
    {
      id: 3,
      movieName: 'Interstellar',
      genre: 'Adventure',
      rating: 9,
      releaseYear: 2014,
      isWatched: false
    },
    {
      id: 4,
      movieName: '3 Idiots',
      genre: 'Comedy',
      rating: 10,
      releaseYear: 2009,
      isWatched: true
    },
    {
      id: 5,
      movieName: 'Jawan',
      genre: 'Thriller',
      rating: 7,
      releaseYear: 2023,
      isWatched: false
    }
  ];
  getNewTodo(newtodoObj: Itodo) {
    this.todoArr.unshift(newtodoObj);
    this._snackBar.openSnackBar(`Movie Added Successfully...!`)

  }
  getUpdatedTodo(updatetodoObj: Itodo) {
    let getIndex = this.todoArr.findIndex(t => t.id === updatetodoObj.id);
    console.log(getIndex);

    this.todoArr[getIndex] = updatetodoObj;
    this._snackBar.openSnackBar(`Todo Updated Successfully...!`);

  }
  getEiditedTodo(edittodoObj:Itodo) {
    this.editObj=edittodoObj
   }

   getRemovedTodoId(Id: number){
    let getIndex = this.todoArr.findIndex(t=>t.id===Id);
    this.todoArr.splice(getIndex,1)
    this._snackBar.openSnackBar(`Todo Deleted Successfully....!`)
   }
}
