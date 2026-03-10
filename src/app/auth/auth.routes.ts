import { Routes } from "@angular/router";
import { LoginPageComponent } from "./pages/login-page.component/login-page.component.js";



export const authRoutes: Routes = [

    {
        path: '',
        component: LoginPageComponent,
        children: [
            {
                path: 'login',
                component: LoginPageComponent,
            },
            {
                path: '**',
                redirectTo: 'login',
            }
        ],
    },
];

export default authRoutes;