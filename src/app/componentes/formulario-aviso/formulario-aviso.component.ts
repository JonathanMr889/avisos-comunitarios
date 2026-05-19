import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-formulario-aviso',
  templateUrl: './formulario-aviso.component.html',
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule]
})
export class FormularioAvisoComponent {
  public formulario: FormGroup;
  public foto: string | undefined;

  @Output() avisoCreado = new EventEmitter<{ titulo: string, descripcion: string, foto?: string }>();
  @Output() volver = new EventEmitter<void>(); // <-- Canal para el botón Volver

  constructor(private fb: FormBuilder) {
    this.formulario = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required, Validators.minLength(20)]]
    });
  }

  async tomarFoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });
      this.foto = image.dataUrl;
    } catch (error) {
      console.warn('Cámara cancelada o no disponible');
    }
  }

  enviar() {
    if (this.formulario.valid) {
      this.avisoCreado.emit({
        titulo: this.formulario.value.titulo,
        descripcion: this.formulario.value.descripcion,
        foto: this.foto
      });
      this.formulario.reset();
      this.foto = undefined;
    }
  }

  cancelar() {
    this.formulario.reset();
    this.volver.emit();
  }
}