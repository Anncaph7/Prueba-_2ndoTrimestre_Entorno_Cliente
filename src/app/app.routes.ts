import { Routes } from '@angular/router';
import { PostListComponent } from './pages/post-list/post-list';
import { PostDetailComponent } from './pages/post-detail/post-detail';
import { PostFormComponent } from './pages/post-form/post-form';

export const routes: Routes = [
     { path: '', redirectTo:'post', pathMatch: 'full'},
     { path: 'post', component: PostListComponent },
     {path: 'post/new', component: PostFormComponent},
     { path: 'posts/:id/edit', component: PostFormComponent },
     { path: 'post/:id', component: PostDetailComponent },
     { path: '**', redirectTo: 'post' },
     

];
