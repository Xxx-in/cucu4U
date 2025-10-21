import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-Greetings-feed',
  templateUrl: './Greetings-feed.component.html',
  styleUrls: ['./Greetings-feed.component.scss']
})
export class GreetingsFeedComponent implements OnInit {
  feedGreetings: { img: string; elder: string; message: string; }[] = [
    { img: '/src/assets/images/grandma-lily.png', elder: 'Grandma Lily', message: 'Wishing you a beautiful day!' },
    { img: '/src/assets/images/uncle-ben.png', elder: 'Uncle Ben', message: 'Good morning, sunshine!' },
    { img: '/src/assets/images/auntie-may.png', elder: 'Auntie May', message: 'Sending love and warmth.' },
  ];
  currentGreetingsIndex: number = 0;

  get currentFeedGreetingsImage(): string {
    return this.feedGreetings[this.currentGreetingsIndex].img;
  }
  
  get currentElderName(): string {
    return this.feedGreetings[this.currentGreetingsIndex].elder;
  }
  
  get currentGreetingsMessage(): string {
    return this.feedGreetings[this.currentGreetingsIndex].message;
  }

  constructor(private router: Router, private location: Location) {}

  ngOnInit(): void {
    // Reset index if coming from other routes or based on session
  }

  goBack(): void {
    this.location.back();
  }

  swipeLeft(): void {
    this.currentGreetingsIndex = (this.currentGreetingsIndex + 1) % this.feedGreetings.length;
  }

  swipeRight(): void {
    const currentGreetings = this.feedGreetings[this.currentGreetingsIndex];
    // Navigate using path parameters
    this.router.navigate(['/chatroom', currentGreetings.elder, encodeURIComponent(currentGreetings.img)]);
  }
}