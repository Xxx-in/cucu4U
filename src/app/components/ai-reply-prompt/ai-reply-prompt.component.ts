import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-ai-reply-prompt',
  templateUrl: './ai-reply-prompt.component.html',
  styleUrls: ['./ai-reply-prompt.component.scss']
})
export class AIReplyPromptComponent {
  replyPromptText: string = '';

  constructor(private router: Router, private location: Location) {}

  simulateVoiceInput(): void {
    this.replyPromptText = "A cute cat saying 'Good Morning, Auntie!' with hearts.";
    alert("Simulating voice input: '" + this.replyPromptText + "'");
  }

  generateAndSendReply(): void {
    alert('Simulating generating and sending reply!');
    // Navigate back to chatroom and pass a state to indicate reply was made
    this.router.navigate(['/chatroom', 'Auntie May', encodeURIComponent('/src/assets/images/auntie-may.png')], 
      { state: { replied: true } }
    );
    this.replyPromptText = ''; // Clear prompt
  }

  goBack(): void {
    this.location.back();
  }
}