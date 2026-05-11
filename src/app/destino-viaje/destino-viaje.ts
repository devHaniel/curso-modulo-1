import { Component, HostBinding, Input} from '@angular/core';
import { DestinoViaje as Model } from '../models/destino-viaje.model';

@Component({
  selector: 'app-destino-viaje',
  imports: [],
  templateUrl: './destino-viaje.html',
  styleUrl: './destino-viaje.css',
})
export class DestinoViaje 
{
  @Input() destino? : Model;
  @HostBinding('attr.class') cssClass = 'col-md-4';

  constructor() 
  {
  }

}

