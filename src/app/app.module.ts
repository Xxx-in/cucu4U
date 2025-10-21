import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { MainDashboardComponent } from './components/main-dashboard/main-dashboard.component';
import { AIPromptComponent } from './components/ai-prompt/ai-prompt.component';
import { GreetingsFeedComponent } from './components/greetings-feed/greetings-feed.component';
import { ChatroomComponent } from './components/chatroom/chatroom.component';
import { AIReplyPromptComponent } from './components/ai-reply-prompt/ai-reply-prompt.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    MainDashboardComponent,
    AIPromptComponent,
    GreetingsFeedComponent,
    ChatroomComponent,
    AIReplyPromptComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
