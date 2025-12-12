import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { NewsComponent } from './components/news/news';
import { CamerasComponent } from './components/cameras/cameras';
import { PhotosComponent } from './components/photos/photos';
import { ContactComponent } from './components/contact/contact';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'news', component: NewsComponent },
  { path: 'cameras', component: CamerasComponent },
  { path: 'photos', component: PhotosComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];
