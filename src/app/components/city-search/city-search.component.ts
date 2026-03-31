import { Component ,Output,EventEmitter} from '@angular/core';

@Component({
  selector: 'app-city-search',
  standalone: false,
  templateUrl: './city-search.component.html',
  styleUrl: './city-search.component.scss'
})
export class CitySearchComponent {
 city: string = '';

  @Output() citySearch = new EventEmitter<string>();

  search() {
    if (!this.city.trim()) return;
    this.citySearch.emit(this.city);
    this.city = '';
  }
}