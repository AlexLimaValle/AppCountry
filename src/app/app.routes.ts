import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        redirectTo:"country",
        pathMatch:'full'
    },
    {
        path:'country',
        loadComponent: ()=>import('./country/pages/country-page/country-page').then(e=>e.CountryPage)
    },
    {
        path:'capital',
        loadComponent:()=>import('./country/pages/capital-page/capital-page').then(e=>e.CapitalPage)
    },
    {
        path:'**',
        loadComponent: ()=>import('./country/pages/not-page/not-page').then(e=>e.NotPage)
    },
];
