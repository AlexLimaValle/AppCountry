import { Component, inject, Signal, signal } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { FormComponent } from '../../components/form-component/form-component';
import { CountryInterface } from '../../interfaces/CountryInterface.interface';
import { Country } from '../../services/country';
import { CardCountry } from '../../components/card-country/card-country';

@Component({
  selector: 'app-country-page',
  imports: [ReactiveFormsModule,FormComponent,CardCountry],
  templateUrl: './country-page.html',
  styles: ``,
})
export class CountryPage {
  constructor(private CountryServices:Country){}

  public countrys = signal<CountryInterface[]>([]);
  public loading = signal<boolean>(false);

  public getNameCountry(nameCountry:string){
    this.loading.set(true);
    this.CountryServices.getCountryApi(nameCountry).subscribe(
      (result)=>{ 
        this.loading.set(true);
        this.countrys.set(result);
      },
      (error)=>{
        this.loading.set(true);
        this.countrys.set([]);
      }
    );

  }

  
}
