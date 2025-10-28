import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { City } from '../../services/city';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
  cityName: string = '';
  weatherData: any = null;
  loading: boolean = false;
  error: string = '';

  constructor(private http: HttpClient, private cityService: City) {}  // ✅ Works now

  getWeather() {
    if (!this.cityName.trim()) {
      this.error = 'Please enter a city name.';
      return;
    }

    this.error = '';
    this.loading = true;
    this.weatherData = null;

    const apiKey = '06991355e47b476eaf945238252310'; 
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${this.cityName}&aqi=no`;

    this.http.get<any>(url).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = 'City not found. Try again.';
        console.error('Error fetching weather:', err);
      }
    });
  }

  saveCity() {
    if (this.weatherData) {
      this.cityService.addCity({
        name: this.weatherData.location.name,
        temperature: this.weatherData.current.temp_c
      });
      alert(`${this.weatherData.location.name} saved successfully!`);
    }
  }
}


