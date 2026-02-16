import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { DoctorService } from '../services/doctor.service';
import { IDoctor } from '../model/data';
import { ConfirmComponent } from '../confirm/confirm.component';

@Component({
  selector: 'app-doctor-card',
  templateUrl: './doctor-card.component.html',
  styleUrls: ['./doctor-card.component.scss']
})
export class DoctorCardComponent implements OnInit {

  @Input() doctor!: IDoctor[]

  constructor(private _matDailog: MatDialog,
    private _service: DoctorService
  ) { }

  ngOnInit(): void {
  }


  onRemove(postId: string) {
    let Config = new MatDialogConfig()
    Config.data = `Are You With Id ${postId} Delete`
    Config.width = '400px'
    Config.disableClose = true

    this._matDailog.open(ConfirmComponent, Config).afterClosed().subscribe((input: boolean) => {
      if (input) {
        this._service.onRemove(postId).subscribe(res => {
          this._service.removeSub$.next(postId)
        })
      }
    })
  }

  onEdit(blog: IDoctor) {
    this._service.onEdit$.next(blog)
  }

}
