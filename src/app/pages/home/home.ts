import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {

  destinations = ['France', 'Japan', 'India', 'Australia', 'USA', 'Switzerland'];
  selectedDestination = '';

  itineraries = [
    {
      country: 'France',
      place: 'Paris',
      food: 'Both',
      activity: 'Sightseeing',
      hotel: '3★ Hotel - 3 Nights',
      flight: 50000,
      total: 120000
    },
    {
      country: 'Japan',
      place: 'Tokyo',
      food: 'Non-Veg',
      activity: 'City Tour',
      hotel: '4★ Hotel - 4 Nights',
      flight: 70000,
      total: 150000
    },
    {
      country: 'India',
      place: 'Delhi',
      food: 'Veg',
      activity: 'Heritage Walk',
      hotel: '3★ Hotel - 2 Nights',
      flight: 15000,
      total: 40000
    },
    {
      country: 'India',
      place: 'Kerala',
      food: 'Veg',
      activity: 'Backwater Cruise',
      hotel: 'Houseboat - 2 Nights',
      flight: 16000,
      total: 50000
    },
    {
      country: 'Switzerland',
      place: 'Zurich',
      food: 'Both',
      activity: 'City Exploration',
      hotel: '4★ Hotel - 3 Nights',
      flight: 60000,
      total: 150000
    },
    {
      country: 'USA',
      place: 'New York',
      food: 'Both',
      activity: 'City Tour',
      hotel: '4★ Hotel - 4 Nights',
      flight: 80000,
      total: 180000
    },
    {
      country: 'USA',
      place: 'Las Vegas',
      food: 'Non-Veg',
      activity: 'Entertainment Tour',
      hotel: '4★ Hotel - 3 Nights',
      flight: 78000,
      total: 170000
    },
    {
      country: 'Australia',
      place: 'Melbourne',
      food: 'Veg',
      activity: 'City Walk',
      hotel: '3★ Hotel - 3 Nights',
      flight: 88000,
      total: 190000
    }
  ];

  get filteredItineraries() {
    return this.itineraries.filter(
      i => i.country === this.selectedDestination
    );
  }

  addToCart(pkg: any) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.push(pkg);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${pkg.country} - ${pkg.place} added to cart`);
}

}
