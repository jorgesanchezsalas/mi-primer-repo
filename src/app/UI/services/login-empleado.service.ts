import { Injectable } from '@angular/core';
import { collection, doc, Firestore, getDoc, onSnapshot, setDoc } from '@angular/fire/firestore';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginEmpleadoService {
  formEmpleado!: FormGroup
  login = new BehaviorSubject<boolean>(false)
  taller = new BehaviorSubject<string>('')
  empleado = new BehaviorSubject<EmpleadoModel[]>([])
  constructor(private _fb: Firestore,
    private formBuilder: FormBuilder
  ) {this.form() }


  form(){
    this.formEmpleado = this.formBuilder.group({
      id: ['',[Validators.required]],
      cargo: ['',[Validators.required]],
      password: ['',[Validators.required]],
    })
  }

  getEmpleados(){
    const ref = collection(this._fb,'empleados')
    onSnapshot(ref, (datos)=>{
     this.empleado.next(
      datos.docs.map(res=>{
        return res.data() as EmpleadoModel
      })
     )
    })
    return this.empleado.asObservable()
  }

  addEmpleado(id:string,data:EmpleadoModel){
    const ref = doc(this._fb,'empleados',id)
    return setDoc(ref,data)
  }

  async getEmpleado(id:string,cargo:string,password:string){
    const ref = doc(this._fb,'empleados',id)
    const docSnap = await getDoc(ref);

    if(docSnap.exists()){
      console.log(docSnap.data())
      const dataEmpleado = docSnap.data() as EmpleadoModel
      if(dataEmpleado.cargo === cargo && dataEmpleado.password === password){
        this.login.next(true)
        this.taller.next(dataEmpleado.taller)
      } else {
        this.login.next(false)
        this.taller.next('')
      }
    
    } else {
      this.login.next(false)
      this.taller.next('')
    }
  }

}
export interface EmpleadoModel{
  cargo:string
  password: string
  taller: string
}