import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { LoginComponent } from './components/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { AllUserComponent } from './components/all-user/all-user.component';
import { AddUserComponent } from './components/add-user/add-user.component';

const routes: Routes = [
  {
    path:'',component:WelcomeComponent
  },
  {
    path:'login' ,component:LoginComponent
  },
  {
    path:"home",component:HomeComponent
  },
  {
    path:'all-users',component:AllUserComponent
  },
  {
    path:'add-user',component:AddUserComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
