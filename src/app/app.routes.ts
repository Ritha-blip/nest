import { Routes } from '@angular/router';
import { Home } from './ui/home/home';
import { About } from './ui/about/about';
import { Services } from './ui/services/services';
import { Contact } from './ui/contact/contact';
import { Cybersecurity } from './ui/cybersecurity/cybersecurity';
import { Cloudcomputing } from './ui/cloudcomputing/cloudcomputing';
import { Gis } from './ui/gis/gis';
import { DevOps } from './ui/dev-ops/dev-ops';
import { Consulting } from './ui/consulting/consulting';
import { DataEngineering } from './ui/data-engineering/data-engineering';

export const routes: Routes = [
    
    {path:'',component:Home},
    {path:'home',component: Home},
    {path: 'about',component:About},
    {path:'contact',component:Contact},
    
    {path:'cloudComputing',component:Cloudcomputing},
    {path:'cyberSecurity',component:Cybersecurity},
    {path:'DataEngineering',component:DataEngineering},
     {path:'DevOps',component:DevOps},
     {path:'GIS',component:Gis},
     {path:'Consulting',component:Consulting},
        
    
];
