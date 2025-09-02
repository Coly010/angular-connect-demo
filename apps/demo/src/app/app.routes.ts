import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    loadComponent: () => import('@demo/feature-swipe').then(m => m.SwipeComponent)
  },
  {
    path: 'matches',
    loadComponent: () => import('@demo/feature-matches').then(m => m.MatchesComponent)
  },
  {
    path: 'chat',
    loadComponent: () => import('@demo/feature-chat').then(m => m.ChatComponent)
  },
  {
    path: 'profile',
    loadComponent: () => import('@demo/feature-profile').then(m => m.ProfileComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
