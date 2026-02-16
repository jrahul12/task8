import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DoctorService } from '../services/doctor.service';
import { IDoctor } from '../model/data';

@Component({
  selector: 'app-doctor-form',
  templateUrl: './doctor-form.component.html',
  styleUrls: ['./doctor-form.component.scss']
})
export class DoctorFormComponent implements OnInit {

  doctorForm!: FormGroup;

  isInEdit: boolean = false
  editId!: string

  constructor(private fb: FormBuilder,
    private _service: DoctorService
  ) { }

  ngOnInit(): void {
    this.createForm();
    this.patchData()
  }

  createForm() {
    this.doctorForm = this.fb.group({
      name: ['', Validators.required],
      specialization: ['', Validators.required],
      hospital: ['', Validators.required],
      email: ['', [Validators.required]],
      phone: ['', [Validators.required]]
    });
  }


  patchData() {
    this._service.onEdit$.subscribe(res => {
      this.doctorForm.patchValue(res)
      this.isInEdit = true
      this.editId = res.id
    })
  }

  onSubmit() {
    if (this.doctorForm.valid) {
      let createObj: IDoctor = this.doctorForm.value
      this._service.onAdd(createObj).subscribe(res => {
        let newObj: IDoctor = {
          ...createObj,
          id: res.name
        }
        this._service.addSub$.next(newObj)
        this.doctorForm.reset()
      })
    }
  }

  onUpdate() {
    if (this.doctorForm.valid) {
      let createObj: IDoctor = {
        ...this.doctorForm.value,
        id: this.editId
      }
      this._service.onUpdate(createObj).subscribe(res => {
        this._service.updateSub$.next(createObj)
        this.isInEdit = false
        this.doctorForm.reset()
      })
    }
  }

}
