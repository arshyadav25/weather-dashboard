import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-activity-log',
  standalone: false,
  templateUrl: './activity-log.component.html',
  styleUrl: './activity-log.component.scss'
})
export class ActivityLogComponent implements OnInit {
  ngOnInit(): void {
     localStorage.clear
  }

  @Input() logs: any[] = [];
}
