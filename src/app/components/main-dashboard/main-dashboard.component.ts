import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-main-dashboard',
  templateUrl: './main-dashboard.component.html',
  styleUrls: ['./main-dashboard.component.scss']
})
export class MainDashboardComponent {
  constructor(private router: Router, private location: Location) {}

  goBack(): void {
    this.location.back();
  }

  goToGenerateGreetings(): void {
    this.router.navigate(['/generate-greetings']);
  }

  goToViewMyGreetings(): void {
    // Placeholder for now
  alert('Viewing sent greetings (placeholder)');
  }

  goToIncomingGreetings(): void {
    this.router.navigate(['/feed']);
  }
}