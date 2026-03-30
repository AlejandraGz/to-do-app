import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-to-do-list',
  imports: [FormsModule, CommonModule],
  templateUrl: './to-do-list.html',
  styleUrl: './to-do-list.css',
})
export class ToDoList implements OnInit{
  tareas: { texto: string; completada: boolean}[] = [];
  nuevaTarea: string = '';
  filtro: string = 'todas';
  

  ngOnInit(){
    const tareasGuardadas = localStorage.getItem('tareas');
    if(tareasGuardadas) {
      this.tareas = JSON.parse(tareasGuardadas)
    }
  }
  agregarTarea(){
    if ((this.nuevaTarea.trim() != '') && (!this.tareas.some(t => t.texto === this.nuevaTarea))){
      this.tareas.push({
        texto: this.nuevaTarea, 
        completada: false
      })
      this.nuevaTarea = ''
    }
    this.guardarTareaLocalStorage();
  }
  eliminarTarea(tarea: any){
    this.tareas = this.tareas.filter(t => t !== tarea);
    this.guardarTareaLocalStorage();
  }
  completarTarea(tarea: any){
    tarea.completada = !tarea.completada
    this.guardarTareaLocalStorage();
  }
  obtenerTareasFiltradas(){
    if(this.filtro === 'completadas'){
      return this.tareas.filter(tarea => tarea.completada)
    }
    if(this.filtro === 'pendientes'){
      return this.tareas.filter(tarea => !tarea.completada)
    }
    return this.tareas;
  }
  guardarTareaLocalStorage(){
    localStorage.setItem('tareas', JSON.stringify(this.tareas))
  }
  

}
