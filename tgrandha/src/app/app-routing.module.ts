import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './navigartingcomponents/home/home.component';
import { AboutusComponent } from './navigartingcomponents/aboutus/aboutus.component';
import { CoursesComponent } from './navigartingcomponents/courses/courses.component';
import { LoginComponent } from './navigartingcomponents/login/login.component';
import { TalenthubComponent } from './navigartingcomponents/talenthub/talenthub.component';
import { PagenotfoundComponent } from './navigartingcomponents/pagenotfound/pagenotfound.component';
import { CourseDetailComponent } from './navigartingcomponents/course-detail/course-detail.component';
import { RegisterComponent } from './navigartingcomponents/register/register.component';
import { DashboardComponent } from './navigartingcomponents/dashboard/dashboard.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [

  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  {path:'about',component:AboutusComponent},
  {path:'courses',component:CoursesComponent},
  {path:'course/:id', component: CourseDetailComponent},
  {path:'login',component:LoginComponent},
  {path:'register',component:RegisterComponent},
  {path:'talent-hub',component:TalenthubComponent},
  {path:"dashboard",component:DashboardComponent },
  {path:'**',component:PagenotfoundComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
