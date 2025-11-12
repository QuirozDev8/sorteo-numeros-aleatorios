import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cards } from "./components/cards/cards";
import { CommonModule } from '@angular/common';
import { Sorteo } from './components/sorteo/sorteo';
import { Video } from './components/video/video';
import { Music } from './components/music/music';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sorteo, CommonModule, Video, Cards, Music],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})



export class App {
  protected readonly title = signal('sorteo-salvando-navidad');

  currentView: 'sorteo' | 'video' | 'cards' = 'sorteo';
  selectedNumbers: number[] = [];

  onSorteoCompleted(numbers: number[]) {
    this.selectedNumbers = numbers;
    this.currentView = 'video';
  }

  onVideoEnded() {
    this.currentView = 'cards';
  }

}
