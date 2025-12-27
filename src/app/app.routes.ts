import { Routes } from '@angular/router';
import { Products } from './products/products';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { SingleviewList } from './singleview-list/singleview-list';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'products', component: Products },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'singleview-list/:titileid', component: SingleviewList }
];
