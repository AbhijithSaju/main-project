import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Singleview } from './singleview/singleview';
import { Products } from './products/products';
import { Contacts } from './contacts/contacts';

export const routes: Routes = [
    { path: '', component: Home },
    {path:'home',component:Home},
    {path:'products',component:Products},
    {path:'product/:id',component:Singleview},
    {path:'contacts',component:Contacts}
];
