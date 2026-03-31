import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../../services/weather.service';

@Component({
  selector: 'app-weather-dashboard',
  standalone: false,
  templateUrl: './weather-dashboard.component.html',
  styleUrl: './weather-dashboard.component.scss'
})
export class WeatherDashboardComponent implements OnInit {

  currentWeather: any;
  savedCities: any[] = [];
  logs: any[] = [];
  currentTime: Date = new Date();
  selectedCities: any[] = [];
  comparisonResult: string = '';
  comparison: any = {};

  constructor(private weatherService: WeatherService) { }

  ngOnInit() {

   this.getWeather("Delhi");

    this.savedCities = JSON.parse(localStorage.getItem('cities') || '[]');

this.logs = JSON.parse(localStorage.getItem('logs') || '[]');

    setInterval(() => {
      this.currentTime = new Date();
    }, 1000);
  }

  onCitySearch(city: string) {
    if (!city) return;

    this.getWeather(city);
    this.addLog(`Searched: ${city}`);
  }

 
  getWeather(city: string) {
    this.weatherService.getWeather(city).subscribe({
      next: (data: any) => {
        this.currentWeather = {
          name: data.name,
          temp: data.main.temp,
          humidity: data.main.humidity,
          wind: data.wind.speed,
          condition: data.weather[0].main,
          icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
          time: new Date()
        };
      },
      error: () => {
        alert("City not found");
        this.addLog(`API Failed: ${city}`);
      }
    });
  }

  saveCity() {
    if (!this.currentWeather) return;

    if (this.savedCities.length >= 5) {
      alert("Max 5 cities allowed");
      return;
    }

    let exist = this.savedCities.find(c => c.name === this.currentWeather.name);
    if (exist) {
      alert("City already added");
      return;
    }

    this.savedCities.push(this.currentWeather);

 
    localStorage.setItem('cities', JSON.stringify(this.savedCities));

    this.addLog(`Saved: ${this.currentWeather.name}`);
  }


  removeCity(city: any) {
    this.savedCities = this.savedCities.filter(c => c !== city);

    
    localStorage.setItem('cities', JSON.stringify(this.savedCities));

    this.addLog(`Removed: ${city.name}`);
  }


  refreshCity(city: any) {
    this.weatherService.getWeather(city.name).subscribe({
      next: (data: any) => {
        city.temp = data.main.temp;
        city.humidity = data.main.humidity;
        city.wind = data.wind.speed;

        this.addLog(`Refreshed: ${city.name}`);
      },
      error: () => {
        this.addLog(`Refresh Failed: ${city.name}`);
      }
    });
  }

  addLog(action: string) {
    const log = {
      action: action,
      time: new Date()
    };

    this.logs.unshift(log);
    localStorage.setItem('logs', JSON.stringify(this.logs));
  }


  selectCity(city: any) {
    this.currentWeather = city;
  }

  // ⚖️ COMPARE
  selectForCompare(city: any) {

    if (this.selectedCities.includes(city)) return;

    if (this.selectedCities.length < 2) {
      this.selectedCities.push(city);
    }

    if (this.selectedCities.length === 2) {

      let c1 = this.selectedCities[0];
      let c2 = this.selectedCities[1];

      this.comparison = {
        temp: c1.temp > c2.temp ? c1.name : c2.name,
        humidity: c1.humidity > c2.humidity ? c1.name : c2.name,
        wind: c1.wind > c2.wind ? c1.name : c2.name
      };

      this.comparisonResult =
        `${this.comparison.temp} is hotter, ${this.comparison.humidity} is more humid, ${this.comparison.wind} has faster wind`;

      this.addLog(`Compared: ${c1.name} vs ${c2.name}`);

      this.selectedCities = [];
    }
  }
}