import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export interface Publicacion {
  id: string;
  titulo: string;
  descripcion: string;
  fecha: Date;
  fotoBase64?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AvisoService {
  private STORAGE_KEY = 'avisos_peor_es_nada';

  constructor() { }

  async obtenerPublicaciones(): Promise<Publicacion[]> {
    const { value } = await Preferences.get({ key: this.STORAGE_KEY });
    if (value) {
      const datos = JSON.parse(value);
      return datos.map((aviso: any) => ({
        ...aviso,
        fecha: new Date(aviso.fecha)
      }));
    }
    return [];
  }

  async guardarPublicacion(nuevoAviso: Publicacion): Promise<void> {
    const publicaciones = await this.obtenerPublicaciones();
    publicaciones.unshift(nuevoAviso);
    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(publicaciones)
    });
  }

  async eliminarPublicacion(id: string): Promise<void> {
    const publicaciones = await this.obtenerPublicaciones();
    const filtradas = publicaciones.filter(p => p.id !== id);
    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(filtradas)
    });
  }
}