import { inject } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserUseCase } from '../../../../domain/usecases/user-use-case';
import { UserModel } from '../../../../domain/models/user.model';
import { doc, Firestore, getDoc } from '@angular/fire/firestore';
import { combineLatest, from, map } from 'rxjs';
import { ReadDocumentService } from '../../services/read-document.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const readDocumentService= inject(ReadDocumentService)
 
  return readDocumentService.getAdmin()
};
