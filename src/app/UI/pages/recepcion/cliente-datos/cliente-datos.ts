import { Component, inject, input } from '@angular/core';
import { RecepcionService } from '../../../services/recepcion-service';
import { ClientModel } from '../../../../../domain/models/client.model';

@Component({
  selector: 'app-cliente-datos',
  standalone: true,
  imports: [],
  templateUrl: './cliente-datos.html',
  styleUrl: './cliente-datos.scss',
})
export class ClienteDatos {

  cliente = input.required<ClientModel|null>()
 

  
}
