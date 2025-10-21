import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-chatroom',
  templateUrl: './chatroom.component.html',
  styleUrls: ['./chatroom.component.scss']
})
export class ChatroomComponent implements OnInit {
  elderName: string = '';
  greetingsImg: string = '';
  hasReplied: boolean = false; // Controls visibility of reply and reward

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location
  ) {
    // Check if navigation state has "replied" status
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state && navigation.extras.state['replied']) {
      this.hasReplied = true;
    }
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.elderName = params.get('elderName') || 'Elder';
      this.greetingsImg = decodeURIComponent(params.get('greetingsImg') || '/src/assets/images/no-greetings.png');
    });
  }

  replyWithGreetings(): void {
    this.router.navigate(['/reply-greetings']);
  }

  goBack(): void {
    this.location.back();
  }
}