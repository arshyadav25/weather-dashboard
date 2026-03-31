import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-saved-cities',
  standalone: false,
  templateUrl: './saved-cities.component.html',
  styleUrl: './saved-cities.component.scss'
})
export class SavedCitiesComponent {

 @Input() cities: any[] = [];

  @Output() remove = new EventEmitter<any>();
  @Output() refresh = new EventEmitter<any>();
  @Output() select = new EventEmitter<any>();
  @Output() compare = new EventEmitter<any>();
}
