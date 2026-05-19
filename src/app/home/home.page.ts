import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, IonModal } from '@ionic/angular';
import { AvisoService, Publicacion } from '../servicios/aviso.service';
import { ListaAvisosComponent } from '../componentes/lista-avisos/lista-avisos.component';
import { FormularioAvisoComponent } from '../componentes/formulario-aviso/formulario-aviso.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  standalone: true,
  imports: [CommonModule, IonicModule, ListaAvisosComponent, FormularioAvisoComponent]
})
export class HomePage implements OnInit {
  @ViewChild('modalConfirmacion') modalConfirmacion!: IonModal;

  vistaActual: 'lista' | 'formulario' = 'lista';
  listaPublicaciones: Publicacion[] = [];
  idParaBorrar: string = '';

  constructor(private avisoService: AvisoService) {}

  async ngOnInit() {
    this.listaPublicaciones = await this.avisoService.obtenerPublicaciones();
  }

  cambiarPantalla(vista: 'lista' | 'formulario') {
    this.vistaActual = vista;
  }

  async procesarNuevoAviso(datos: any) {
    const nuevo: Publicacion = {
      id: Date.now().toString(),
      titulo: datos.titulo,
      descripcion: datos.descripcion,
      fecha: new Date(),
      fotoBase64: datos.foto
    };
    await this.avisoService.guardarPublicacion(nuevo);
    this.listaPublicaciones = await this.avisoService.obtenerPublicaciones();
    this.vistaActual = 'lista';
  }

  abrirModalEliminar(id: string) {
    this.idParaBorrar = id;
    this.modalConfirmacion.present();
  }

  async confirmarEliminacion() {
    await this.avisoService.eliminarPublicacion(this.idParaBorrar);
    this.listaPublicaciones = await this.avisoService.obtenerPublicaciones();
    this.modalConfirmacion.dismiss();
  }
}