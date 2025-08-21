import { Routes } from '@angular/router';
import { Login } from './ui/login/login';
import { AddEmploye } from './ui/add-employe/add-employe';
import Home from './ui/home/home';
import { DetailEmploye } from './ui/detail-employe/detail-employe';
import { PageNotFound } from './ui/page-not-found/page-not-found';
import { inject } from '@angular/core';
import { Auth } from './core/services/auth';


export const routes: Routes = [
    { path: 'employes', title:'Employés - Mosali', component: Home, canActivate: [ () => inject(Auth).isLoggedIn()]},
    { path: 'login', title:'Connexion - Mosali', component: Login},
    { path: 'add-employe', title:'Nouvel employé - Mosali', component: AddEmploye, canActivate: [ () => inject(Auth).isLoggedIn()]},
    { path: 'employes/:id', component: DetailEmploye, canActivate: [ () => inject(Auth).isLoggedIn()]},
    { path: '404', title:'Page non trouvée', component:PageNotFound },
    { path: '', pathMatch:'full', redirectTo:'employes'},
    { path: "**", redirectTo: '404'}
];
