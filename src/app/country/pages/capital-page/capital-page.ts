import { Component, computed, Signal, signal } from '@angular/core';
import { FormComponent } from '../../components/form-component/form-component';
import { CommonModule } from '@angular/common';
import { CapitalInterface } from '../../interfaces/CapitalInterface.interface';
import { Country } from '../../services/country';
import { CardCountry } from '../../components/card-country/card-country';

@Component({
  selector: 'app-capital-page',
  standalone: true,
  imports: [FormComponent, CommonModule, CardCountry],
  templateUrl: './capital-page.html',
  styles: ``,
})
export class CapitalPage {
  constructor(private CountryServices: Country) {}

  public capitals = signal<CapitalInterface[]>([]);
  public loading = signal<boolean>(false);

  public getCapitaName(nameCapital: string) {
    this.loading.set(true); 
    this.CountryServices.getCapitalApi(nameCapital).subscribe(
      (result) => {
        this.capitals.set(result);
      },
      (error) => {
        this.capitals.set([]);
      }
    );
  }
}