import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { MainDashboardComponent } from './components/main-dashboard/main-dashboard.component';
import { AIPromptComponent } from './components/ai-prompt/ai-prompt.component';
import { GreetingsFeedComponent } from './components/greetings-feed/greetings-feed.component';
import { ChatroomComponent } from './components/chatroom/chatroom.component';
import { AIReplyPromptComponent } from './components/ai-reply-prompt/ai-reply-prompt.component';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'dashboard', component: MainDashboardComponent },
  { path: 'generate-greetings', component: AIPromptComponent },
  { path: 'feed', component: GreetingsFeedComponent },
  { path: 'chatroom/:elderName/:greetingsImg', component: ChatroomComponent },
  { path: 'reply-greetings', component: AIReplyPromptComponent },
  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
