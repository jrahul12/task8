import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IDoctor } from '../model/data';

@Injectable({
  providedIn: 'root'
})
export class DoctorService {

  BASE_URL: string = environment.BASE_URL

  DOCTOR_URL: string = `${this.BASE_URL}/doctor.json`

  constructor(private _http: HttpClient) { }

  fetchAll(): Observable<IDoctor[]> {
    return this._http.get<IDoctor[]>(this.DOCTOR_URL).pipe(
      map((obj: any) => {
        const doctorArr: IDoctor[] = []
        for (const key in obj) {
          doctorArr.push({
            ...obj[key],
            id: key
          })
        }
        return doctorArr
      })
    )
  }

  addSub$: Subject<IDoctor> = new Subject<IDoctor>()

  onAdd(doctor: IDoctor): Observable<{ name: string }> {
    return this._http.post<{ name: string }>(this.DOCTOR_URL, doctor)
  }

  removeSub$: Subject<string> = new Subject<string>()

  onRemove(id: string): Observable<any> {
    let URL = `${this.BASE_URL}/doctor/${id}.json`
    return this._http.delete<any>(URL)
  }

  onEdit$: Subject<IDoctor> = new Subject<IDoctor>()

  updateSub$: Subject<IDoctor> = new Subject<IDoctor>()

  onUpdate(doctor: IDoctor): Observable<IDoctor> {
    let URL = `${this.BASE_URL}/doctor/${doctor.id}.json`
    return this._http.patch<IDoctor>(URL, doctor)
  }

}
