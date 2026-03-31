import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  apiKey = '3db330bcaddd8c7b0c2b47a1e2b602eb';

  constructor(private http: HttpClient) {}

  getWeather(city: string) {

    console.log("hyy")
    return this.http.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`
    );

  }
}