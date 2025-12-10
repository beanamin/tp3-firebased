import { Routes } from '@angular/router';
import { BienvenueComponent } from './bienvenue/bienvenue.component';
import { ContactComponent } from './contact/contact.component';
import { FormationsComponent } from './formations/formations.component';
import { FormationsDetailsComponent } from './formations-details/formations-details.component';
import { InscriptionComponent } from './inscription/inscription.component';
import { BlogComponent } from './blog/blog.component';
import { AproposComponent } from './apropos/apropos.component';

/*
| URI                        | Vue associée                  |
|----------------------------|-------------------------------|
| `/`                        | Page de bienvenue             |
| `/apropos`                   | Page À propos                 |
| `/formations`                 | Page Liste des formations     |
| `/formations/:id`             | Page Détails de formation     |
| `/contact`                 | Page Contact                  |
| `/inscription`                | Page d'inscription à une formation |
| `/blog`                    | Page Blog                     |
*/

export const routes: Routes = [
{
    path:"contact",
    component: ContactComponent
},
{
    path:"formation",
    component: FormationsComponent
},
{
    path:"formation/:id",
    component: FormationsDetailsComponent
},
{
    path:"inscription",
    component: InscriptionComponent
},
{
    path:"blog",
    component: BlogComponent
},
{
    path:"apropos",
    component: AproposComponent
},
{
    path: "",
    component: BienvenueComponent
},
];