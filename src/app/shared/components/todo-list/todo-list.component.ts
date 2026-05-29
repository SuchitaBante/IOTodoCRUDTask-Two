import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Itodo } from '../../models/Itodo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent {
  @Input() gettodos!:Itodo[]
  @Output() emitEdittodo:EventEmitter<Itodo>= new EventEmitter<Itodo>
  @Output() emitRemovedtodo:EventEmitter<number>= new EventEmitter<number>

  onEditTodo(edittodo:Itodo){
    this.emitEdittodo.emit(edittodo)

  }
  onRemove(id:number){
    this.emitRemovedtodo.emit(id);
  }

}
