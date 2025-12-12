import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cameras',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cameras.component.html',
  styleUrls: ['./cameras.component.css']
})
export class CamerasComponent {
  cameras = [
    {
      location: 'Downtown Station',
      description: 'Live view of downtown area showing current weather conditions.',
      image: 'assets/images/cameras/Downtown Station.jpg'
    },
    {
      location: 'Airport Terminal',
      description: 'Monitor weather conditions at the main airport terminal.',
      image: 'assets/images/cameras/Airport Terminal.jpg'
    },
    {
      location: 'Beach Front',
      description: 'Real-time view of beach and coastal weather.',
      image: 'assets/images/cameras/Beach Front.jpg'
    },
    {
      location: 'Mountain Peak',
      description: 'High altitude weather monitoring station.',
      image: 'assets/images/cameras/Mountain Peak.jpg'
    },
    {
      location: 'City Park',
      description: 'Central park weather conditions and visibility.',
      image: 'assets/images/cameras/City Park.jpg'
    },
    {
      location: 'Harbor View',
      description: 'Monitor maritime weather and sea conditions.',
      image: 'assets/images/cameras/Harbor View.jpg'
    }
  ];
}
