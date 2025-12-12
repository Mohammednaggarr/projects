import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news.component.html'
})
export class NewsComponent {
  newsArticles = [
    {
      title: 'Climate Change Updates',
      description: 'Recent studies show significant changes in global weather patterns. Scientists are monitoring these changes closely to better predict future weather events.'
    },
    {
      title: 'Seasonal Weather Forecast',
      description: 'This winter is expected to bring colder temperatures across many regions. Meteorologists advise preparation for potential snowstorms.'
    },
    {
      title: 'Weather Technology Advances',
      description: 'New satellite technology improves weather prediction accuracy by 30%. This advancement will help communities prepare better for severe weather.'
    },
    {
      title: 'Extreme Weather Events',
      description: 'Understanding extreme weather patterns helps us stay safe. Learn about warning signs and how to protect yourself and your family.'
    }
  ];
}
