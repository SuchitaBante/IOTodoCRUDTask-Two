import { Component, ElementRef, EventEmitter, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { Input } from '@angular/core';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnChanges {
  ngOnChanges(changes: SimpleChanges): void {

    if(!!changes ['editObjPatch'].currentValue){
      this.isInEditMode= true;
      this.movieName.nativeElement.value= this.editObjPatch.movieName;
      this.genre.nativeElement.value=this.editObjPatch.genre;
      this.rating.nativeElement.value=this.editObjPatch.rating;
      this.releaseYear.nativeElement.value=this.editObjPatch.releaseYear;
      this.isWatched.nativeElement.value=this.editObjPatch.isWatched;
    }




    throw new Error('Method not implemented.');
  }
@Input() editObjPatch!:Itodo;
  
  isInEditMode: boolean = false



@ViewChild('movieName') movieName!: ElementRef;
@ViewChild('genre') genre!:ElementRef;
@ViewChild('rating') rating!:ElementRef;
@ViewChild('releaseYear') releaseYear!:ElementRef;
@ViewChild('isWatched') isWatched!:ElementRef;

@Output() emitNewTodoObj: EventEmitter<Itodo>= new EventEmitter<Itodo>
@Output() editUpdatedObj: EventEmitter<Itodo>= new EventEmitter<Itodo>

 
  onAddTodo() {
    let NEW_TODO: Itodo = {
      id: Date.now(),
      movieName:this.movieName.nativeElement.value,
      genre:this.genre.nativeElement.value,
      rating: this.rating.nativeElement.value,
      releaseYear: this.releaseYear.nativeElement.value,
      isWatched: this.isWatched.nativeElement.value

    }
    console.log(NEW_TODO);
    this.emitNewTodoObj.emit(NEW_TODO)
  }

  onUpdateTodo(){
let UPDATED_OBJ:Itodo={
  id: this.editObjPatch.id,
  movieName: this.movieName.nativeElement.value,
  genre:this.genre.nativeElement.value,
  rating: this.rating.nativeElement.value,
  releaseYear: this.releaseYear.nativeElement.value,
  isWatched:this.isWatched.nativeElement.value
}
console.log(UPDATED_OBJ);
this.editUpdatedObj.emit(UPDATED_OBJ);
this.movieName.nativeElement.value ='';
this.genre.nativeElement.value ='';
this.rating.nativeElement.value ='';
this.releaseYear.nativeElement.value='',
this.isWatched.nativeElement.value ='';

this.isInEditMode=false

  }

}
    
    


