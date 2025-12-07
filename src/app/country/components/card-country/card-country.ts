import { Component, Input } from '@angular/core';
import { CountryInterface } from '../../interfaces/CountryInterface.interface';
import { CapitalInterface } from '../../interfaces/CapitalInterface.interface';

@Component({
  selector: 'app-card-country',
  imports: [],
  templateUrl: './card-country.html',
  styles: ``,
})
export class CardCountry {
  @Input()
  public countryData!:CountryInterface | CapitalInterface;


  
}
