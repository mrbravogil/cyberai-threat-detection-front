import { Routes } from '@angular/router';
import { notAuthenticatedGuard } from './auth/guards/not-authenticated.guards-guard.js';

export const routes: Routes = [

    {
        path: 'auth',
        loadChildren: () => import('./auth/auth.routes'),
        canMatch: [notAuthenticatedGuard] 
    },

    {
        path: 'app',
        loadChildren: () => import('./threat-app-front/threat-app-front.routes.js')
    },

    {
        path: '**',
        redirectTo: 'app'
    }


];
