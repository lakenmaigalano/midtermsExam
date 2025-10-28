import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class City {
  private savedCities: { name: string; temperature: number }[] = [];

  addCity(city: { name: string; temperature: number }): void {
    this.savedCities.push(city);
  }

  getCities(): { name: string; temperature: number }[] {
    return this.savedCities;
  }

  removeCity(index: number): void {
    this.savedCities.splice(index, 1);
  }
}
