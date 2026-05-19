import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Publicacion } from '../../servicios/aviso.service';

@Component({
  selector: 'app-lista-avisos',
  templateUrl: './lista-avisos.component.html',
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class ListaAvisosComponent {
  @Input() publicaciones: Publicacion[] = [];
  @Output() eliminar = new EventEmitter<string>();
}