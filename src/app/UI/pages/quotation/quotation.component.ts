import { Component } from '@angular/core';
import { QuotationViewComponent } from "../../bussines/quotation/quotation-view/quotation-view.component";

@Component({
  selector: 'app-quotation',
  standalone: true,
  imports: [QuotationViewComponent],
  templateUrl: './quotation.component.html',
  styleUrl: './quotation.component.scss'
})
export class QuotationComponent {

}
