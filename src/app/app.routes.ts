import { Routes } from '@angular/router';

export const routes: Routes = [

{
    path: 'cards',
    loadComponent: () => import('./components/cards/cards').then(m => m.Cards)    
}

];
