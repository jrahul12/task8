import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {
  constructor(private _snackBar: MatSnackBar) { }

  snackBar(data: string) {
    this._snackBar.open(data, 'close', {
      verticalPosition: 'top',
      horizontalPosition: 'left',
      duration: 3000
    })
  }

  Spinner$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)

}
