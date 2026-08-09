import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TechnicalModel } from '../../../domain/models/technical.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TechnicalService {
  editable!:boolean
  technicalForm!: FormGroup
  tecnicos: TechnicalModel[] = []
  constructor(
    private _formBuilder: FormBuilder
  ) { 
    this.technicalFormInit()
  }

  technicalFormInit(){
    this.technicalForm = this._formBuilder.group({
      carnet: ['',[Validators.required]],
      nombre: ['',[Validators.required]],
      apellidoPaterno: ['',[Validators.required]],
      apellidoMaterno: ['',[Validators.required]]  
    })
  }

  editForm(technical:TechnicalModel){
    this.technicalForm.patchValue(technical)
  }

  getAll(): Observable<TechnicalModel[]>{
    return of(this.tecnicos)
  }

  addTechnical(data: TechnicalModel):void{
    this.tecnicos.push(data)
  }
}
