import { Routes } from '@angular/router';

export const routes: Routes = [

{
    path: 'cards',
    loadComponent: () => import('./components/cards/cards').then(m => m.Cards)    
},
{
    path:'index',
    loadComponent: () => import('./components/index').then(m => m.Index)
},
{
    path: 'sorteo/:itemId',
    loadComponent: () => import('./components/sorteo/sorteo').then(m => m.Sorteo)
},
{
    path: 'video/:itemId',
    loadComponent: () => import('./components/video/video').then(m => m.Video)
},
{
    path: 'cards/:itemId',
    loadComponent: () => import('./components/cards/cards').then(m => m.Cards)
},
{
    path: '',
    redirectTo: 'index',
    pathMatch: 'full'
}


];
