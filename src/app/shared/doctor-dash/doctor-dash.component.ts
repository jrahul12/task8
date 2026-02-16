import { Component, OnInit } from '@angular/core';
import { SnackbarService } from '../services/snackbar.service';
import { DoctorService } from '../services/doctor.service';
import { IDoctor } from '../model/data';

@Component({
  selector: 'app-doctor-dash',
  templateUrl: './doctor-dash.component.html',
  styleUrls: ['./doctor-dash.component.scss']
})
export class DoctorDashComponent implements OnInit {
  doctorArr: IDoctor[] = []

  constructor(private _blog: DoctorService,
    private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchAll()
    this.onAdd()
    this.onRemove()
    this.onUpdate()
  }

  fetchAll() {
    this._blog.fetchAll().subscribe(res => {
      this.doctorArr = res
      this._snackBar.snackBar(`Blog Fetched SuccessFully`)
    })
  }

  onAdd() {
    this._blog.addSub$.subscribe(res => {
      this.doctorArr.unshift(res)
      this._snackBar.snackBar(`Blog Added SuccessFully`)
      console.log(res);

    })
  }

  onRemove() {
    this._blog.removeSub$.subscribe(res => {
      let value = this.doctorArr.findIndex(b => b.id === res)
      if (value > -1) {
        this.doctorArr.splice(value, 1)
        this._snackBar.snackBar(`Blog Removed SuccessFully`)
      }
    })
  }

  onUpdate() {
    this._blog.updateSub$.subscribe(res => {
      let value = this.doctorArr.findIndex(b => b.id === res.id)
      this.doctorArr[value] = res
      this._snackBar.snackBar(`Blog Updated SuccessFully`)
    })
  }

}
