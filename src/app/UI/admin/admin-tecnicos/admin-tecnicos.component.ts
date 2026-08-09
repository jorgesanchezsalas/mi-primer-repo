import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { EmpleadoModel, LoginEmpleadoService } from '../../services/login-empleado.service';

@Component({
  selector: 'app-admin-tecnicos',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './admin-tecnicos.component.html',
  styleUrl: './admin-tecnicos.component.scss'
})
export class AdminTecnicosComponent {
  private _loginEmpleado = inject(LoginEmpleadoService)
  formTecnico = new FormGroup({
    id: new FormControl(),
    cargo: new FormControl(),
    password: new FormControl(),
    taller: new FormControl()
  })

  addTecnico(){
    const empleado: EmpleadoModel = {
      cargo: this.formTecnico.value.cargo,
      password: this.formTecnico.value.password,
      taller: this.formTecnico.value.taller
    }
    this._loginEmpleado.addEmpleado(this.formTecnico.value.id,empleado).then(
      ()=>{
        alert('Nuevo Empleado')
      }
    )
  }

}
