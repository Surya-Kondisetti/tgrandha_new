import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './commoncomponents/navbar/navbar.component';
import { FooterComponent } from './commoncomponents/footer/footer.component';
import { HomeComponent } from './navigartingcomponents/home/home.component';
import { CoursesComponent } from './navigartingcomponents/courses/courses.component';
import { TalenthubComponent } from './navigartingcomponents/talenthub/talenthub.component';
import { AboutusComponent } from './navigartingcomponents/aboutus/aboutus.component';
import { LoginComponent } from './navigartingcomponents/login/login.component';
import { PagenotfoundComponent } from './navigartingcomponents/pagenotfound/pagenotfound.component';
import { BannerComponent } from './navigartingcomponents/home/banner/banner.component';
import { CategoryComponent } from './navigartingcomponents/home/category/category.component';
import { OurlearningComponent } from './navigartingcomponents/home/ourlearning/ourlearning.component';
import { BroadcoursesComponent } from './navigartingcomponents/home/broadcourses/broadcourses.component';
import { GoalsComponent } from './navigartingcomponents/home/goals/goals.component';
import { FaqComponent } from './navigartingcomponents/home/faq/faq.component';
import { StoryComponent } from './navigartingcomponents/home/story/story.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Banner1Component } from './navigartingcomponents/courses/banner1/banner1.component';
import { FeaturedcoursesComponent } from './navigartingcomponents/courses/featuredcourses/featuredcourses.component';
import { FreelearningComponent } from './navigartingcomponents/courses/freelearning/freelearning.component';
import { CourseDetailComponent } from './navigartingcomponents/course-detail/course-detail.component';
import { Banner3Component } from './navigartingcomponents/talenthub/banner3/banner3.component';
import { RegisterComponent } from './navigartingcomponents/register/register.component';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { DashboardComponent } from './navigartingcomponents/dashboard/dashboard.component';
import { Banner7Component } from './navigartingcomponents/dashboard/banner7/banner7.component';
import { SkillRankComponent } from './navigartingcomponents/dashboard/skill-rank/skill-rank.component';
import { TaskCompletedComponent } from './navigartingcomponents/dashboard/task-completed/task-completed.component';
import { UpcomingSubmissionComponent } from './navigartingcomponents/dashboard/upcoming-submission/upcoming-submission.component';
import { CourseLisComponent } from './navigartingcomponents/dashboard/course-lis/course-lis.component';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { CircularProgressComponent } from './navigartingcomponents/dashboard/circular-progress/circular-progress.component';
import { SocialLoginModule, SocialAuthServiceConfig } from 'angularx-social-login';
import { GoogleLoginProvider, FacebookLoginProvider } from 'angularx-social-login';
@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    HomeComponent,
    CoursesComponent,
    TalenthubComponent,
    AboutusComponent,
    LoginComponent,
    PagenotfoundComponent,
    BannerComponent,
    CategoryComponent,
    OurlearningComponent,
    BroadcoursesComponent,
    GoalsComponent,
    FaqComponent,
    StoryComponent,
    Banner1Component,
    FeaturedcoursesComponent,
    FreelearningComponent,
    CourseDetailComponent,
    Banner3Component,
    RegisterComponent,
    DashboardComponent,
    Banner7Component,
    SkillRankComponent,
    TaskCompletedComponent,
    UpcomingSubmissionComponent,
    CourseLisComponent,
    CircularProgressComponent

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    BrowserAnimationsModule,
    MatSnackBarModule,
    MatIconModule,
    MatMenuModule,
    MatButtonModule
  ],
  providers: [
    {
      provide: 'SocialAuthServiceConfig',
      useValue: {
        autoLogin: false,
        providers: [
          {
            id: GoogleLoginProvider.PROVIDER_ID,
            provider: new GoogleLoginProvider('GOOGLE_CLIENT_ID_HERE'),
          },
          {
            id: FacebookLoginProvider.PROVIDER_ID,
            provider: new FacebookLoginProvider('FACEBOOK_APP_ID_HERE'),
          }
        ],
      } as SocialAuthServiceConfig,
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
