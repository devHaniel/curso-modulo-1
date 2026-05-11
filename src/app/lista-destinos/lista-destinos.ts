import { Component } from '@angular/core';
import { DestinoViaje as DestinoViajeComponent } from '../destino-viaje/destino-viaje';
import {DestinoViaje} from '../models/destino-viaje.model';

@Component({
  selector: 'app-lista-destinos',
  imports: [DestinoViajeComponent],
  templateUrl: './lista-destinos.html',
  styleUrl: './lista-destinos.css',
})
export class ListaDestinos 
{
  destinos : DestinoViaje[];

  constructor()
  {
    this.destinos = [];
  }

  guardar(nombre: string, url : string) : boolean
  {
    let destinoViaje = new DestinoViaje(nombre, url);

    this.destinos.push(destinoViaje);

    console.log(this.destinos);
    return false;
  }
}
