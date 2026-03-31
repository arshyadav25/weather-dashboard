import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WeatherDashboardComponent } from './components/weather-dashboard/weather-dashboard.component';
import { CitySearchComponent } from './components/city-search/city-search.component';
import { SavedCitiesComponent } from './components/saved-cities/saved-cities.component';
import { WeatherCardComponent } from './components/weather-card/weather-card.component';
import { ActivityLogComponent } from './components/activity-log/activity-log.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    WeatherDashboardComponent,
    CitySearchComponent,
    SavedCitiesComponent,
    WeatherCardComponent,
    ActivityLogComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
     FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
