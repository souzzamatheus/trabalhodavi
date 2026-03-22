import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { ProdutosComponent } from './pages/produtos/produtos';
import { DetalheComponent } from './pages/detalhe/detalhe';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'produtos', component: ProdutosComponent },
  { path: 'produto/:id', component: DetalheComponent }
];