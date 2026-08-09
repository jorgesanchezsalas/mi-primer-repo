import { Component } from '@angular/core';
import { Cliente } from "../../pages/cliente/cliente";

@Component({
  selector: 'app-admin-clientes',
  standalone: true,
  imports: [Cliente],
  templateUrl: './admin-clientes.component.html',
  styleUrl: './admin-clientes.component.scss'
})
export class AdminClientesComponent {

}
