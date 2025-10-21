import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-ai-prompt',
  templateUrl: './ai-prompt.component.html',
  styleUrls: ['./ai-prompt.component.scss']
})
export class AIPromptComponent {
  promptText: string = '';
  imageGenerated: boolean = false;
  generatedGreetingsImage: string = '';

  constructor(private router: Router, private location: Location) {}

  simulateVoiceInput(): void {
    this.promptText = "A beautiful sunrise with a blooming garden and 'Good Morning!' written elegantly.";
    alert("Simulating voice input: '" + this.promptText + "'");
  }

  generateImage(): void {
    // Simulate API call delay
    setTimeout(() => {
      this.generatedGreetingsImage = '/src/assets/images/generated-Greetings.png';
      this.imageGenerated = true;
    }, 1000);
  }

  addLoveAndShare(): void {
    alert('Simulating adding love and sharing Greetings!');
    this.router.navigate(['/dashboard']);
    this.resetScreen();
  }

  goBack(): void {
    this.resetScreen();
    this.location.back();
  }

  private resetScreen(): void {
    this.promptText = '';
    this.imageGenerated = false;
    this.generatedGreetingsImage = '';
  }
}