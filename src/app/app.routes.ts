import { Routes } from '@angular/router';
import { Search } from './pages/search/search';
import { Results } from './pages/results/results';
import { RepositoryDetails } from './pages/repository-details/repository-details';

export const appRoutes: Routes = [
  {
    path: '',
    component: Search
  },
  {
    path: 'results/:username',
    component: Results
  },
  {
    path: 'repository/:owner/:repo', component: RepositoryDetails
  },
  {
    path: '**', redirectTo: '', pathMatch: 'full'
  }
];