import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CountryInterface } from '../interfaces/CountryInterface.interface';
import { HttpClient } from '@angular/common/http';
import { CapitalInterface } from '../interfaces/CapitalInterface.interface';

@Injectable({
  providedIn: 'root',
})
export class Country {

  constructor(private http:HttpClient){}

  private url:string = "https://restcountries.com/v3.1/name";

  private capitalUrl:string = "https://restcountries.com/v3.1/capital"

  public getCountryApi(name:string): Observable<CountryInterface[]>
  {
    return this.http.get<CountryInterface[]>(`${this.url}/${name}`);
  }

  public getCapitalApi(name:string): Observable<CapitalInterface[]>
  {
    return this.http.get<CapitalInterface[]>(`${this.capitalUrl}/${name}`);
  }
}
