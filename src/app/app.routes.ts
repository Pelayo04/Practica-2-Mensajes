import { Routes } from '@angular/router';
import { CatalogoComponent } from './components/producto/catalogo/catalogo.component';

export const routes: Routes = [
    {path: '',component: CatalogoComponent},
    {path: '**', redirectTo: ''},
];
