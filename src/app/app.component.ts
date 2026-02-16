import { Component, OnInit } from '@angular/core';
import { SnackbarService } from './shared/services/snackbar.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {

  isload: boolean = false

  constructor(private _loader: SnackbarService) { }

  ngOnInit(): void {
    this._loader.Spinner$.subscribe(res => {
      this.isload = res
    })
  }

}
