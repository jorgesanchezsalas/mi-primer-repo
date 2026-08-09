import { CanActivateFn } from '@angular/router';
import { ReadDocumentService } from '../../services/read-document.service';
import { inject } from '@angular/core';

export const tecnicoGuard: CanActivateFn = (route, state) => {
  const readDocumentService= inject(ReadDocumentService)
  let isAdmin = false
  let isTecnico = false
  readDocumentService.getAdmin().subscribe(res=>{
    isAdmin = res
  })
  readDocumentService.getTecnico().subscribe(res=>{
    isTecnico = res
  })
  return isAdmin || isTecnico
};
