import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-photos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './photos.component.html',
  styleUrls: ['./photos.component.css']
})
export class PhotosComponent {
  photos = [
    {
      title: 'Sunny Day',
      description: 'Beautiful clear sky with bright sunshine',
      image: 'assets/images/photos/Sunny Day.jpg'
    },
    {
      title: 'Storm Clouds',
      description: 'Dark clouds gathering before rainfall',
      image: 'assets/images/photos/Storm Clouds.jpg'
    },
    {
      title: 'Rainbow',
      description: 'Colorful rainbow after the rain',
      image: 'assets/images/photos/Rainbow.jpg'
    },
    {
      title: 'Foggy Morning',
      description: 'Dense fog covering the landscape',
      image: 'assets/images/photos/Foggy Morning.jpg'
    },
    {
      title: 'Sunset',
      description: 'Stunning orange and pink sky at dusk',
      image: 'assets/images/photos/Sunset.jpg'
    },
    {
      title: 'Snow Fall',
      description: 'Fresh snow covering the ground',
      image: 'assets/images/photos/Snow Fall.jpg'
    }
  ];
}
