import { Routes } from '@angular/router';
import { ProfileFinderComponent } from './pages/profile-finder/profile-finder';

export const routes: Routes = [
  { path: '', redirectTo: 'profile', pathMatch: 'full' },
  { path: 'profile', component: ProfileFinderComponent },
  { path: '**', redirectTo: 'profile' },
];