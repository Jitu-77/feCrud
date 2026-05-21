import { Routes } from '@angular/router';
import { GetUsersComponent } from './get-users/get-users.component';
import { FormComponent } from './form/form.component';

export const routes: Routes = [
    {
        path: '',component:GetUsersComponent
    },
    {
        path: 'form/:id', component :  FormComponent
    }
];
