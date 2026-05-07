import { Routes } from '@angular/router';
import { Mainpage } from './components/mainpage/mainpage';
import { DeleteEmp } from './components/delete-emp/delete-emp';
import { UpdEmp } from './components/upd-emp/upd-emp';
import { Detailspage } from './components/detailspage/detailspage';

export const routes: Routes = [
    { path: '' , component: Mainpage  },
    { path: 'delete-employee' , component:DeleteEmp },
    { path: 'update-employee' , component: UpdEmp },
    {path : 'get-employees' , component: Detailspage }
    
];
