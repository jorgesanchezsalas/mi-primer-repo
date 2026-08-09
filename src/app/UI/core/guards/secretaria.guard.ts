import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { ReadDocumentService } from '../../services/read-document.service';

export const secretariaGuard: CanActivateFn = (route, state) => {
  const readDocumentService= inject(ReadDocumentService)
  let isAdmin = false
  let isSecretaria = false
  readDocumentService.getAdmin().subscribe(res=>{
    isAdmin = res
  })
  readDocumentService.getSecretaria().subscribe(res=>{
    isSecretaria = res
  })
     return isAdmin || isSecretaria
};
