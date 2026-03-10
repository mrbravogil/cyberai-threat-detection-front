import { Routes } from "@angular/router";
import { ThreatAppFrontLayout } from "./layouts/threat-app-front-layout/threat-app-front-layout";
import { DashboardPageComponent } from "./pages/dashboard-page.component/dashboard-page.component";
import { DocsPageComponent } from "./pages/docs-page.component/docs-page.component";
import { ResultsPageComponent } from "./pages/results-page.component/results-page.component";
import { ThreatsPageComponent } from "./pages/threats-page.component/threats-page.component";



export const threatAppFrontRoutes: Routes = [

    {
        path: '',
        component: ThreatAppFrontLayout,
        children: [
            {
                path: '',
                component: DocsPageComponent,
            },
            {
                path: 'dashboard',
                component: DashboardPageComponent,
            },
            {
                path: 'findings',
                component: ResultsPageComponent,
            },
            {
                path: 'threat',
                component: ThreatsPageComponent,
            },
            {
                path: 'docs',
                component: DocsPageComponent,
            },
            {
                path: '**',
                redirectTo: '',
            },
        ],
    },

    
]

export default threatAppFrontRoutes;