import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  searchCity: string = 'cairo';
  cityName: string = '';
  weatherData: any[] = [{}, {}, {}];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchWeather(this.searchCity);
  }

  onSearchInput() {
    if (this.searchCity) {
      this.fetchWeather(this.searchCity);
    }
  }

  searchWeather() {
    if (this.searchCity) {
      this.fetchWeather(this.searchCity);
    }
  }

  fetchWeather(city: string) {
    const apiKey = '4827b65015d04e57863174322250211';
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(city)}&days=3`;
    
    this.http.get(url).subscribe({
      next: (data: any) => {
        if (data.forecast && data.forecast.forecastday) {
          this.cityName = data.location.name;
          
          data.forecast.forecastday.forEach((day: any, i: number) => {
            const dateObj = new Date(day.date);
            const weekday = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
            
            this.weatherData[i] = {
              day: weekday,
              date: i === 0 ? `${dateObj.getDate()} ${dateObj.toLocaleDateString('en-US', { month: 'long' })}` : '',
              icon: 'https:' + day.day.condition.icon,
              avgTemp: day.day.avgtemp_c,
              maxTemp: day.day.maxtemp_c,
              minTemp: day.day.mintemp_c,
              condition: day.day.condition.text
            };
          });
        }
      },
      error: (error: any) => {
        console.error('Error fetching weather:', error);
      }
    });
  }
}
