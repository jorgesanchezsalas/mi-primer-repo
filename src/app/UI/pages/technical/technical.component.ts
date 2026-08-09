import { Component } from '@angular/core';
import { TechnicalViewComponent } from "../../bussines/technical/technical-view/technical-view.component";

@Component({
  selector: 'app-technical',
  standalone: true,
  imports: [TechnicalViewComponent],
  templateUrl: './technical.component.html',
  styleUrl: './technical.component.scss'
})
export class TechnicalComponent {

}
