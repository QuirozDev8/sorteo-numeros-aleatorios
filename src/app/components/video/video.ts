import { Component, AfterViewInit, ElementRef, ViewChild, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SorteoDataService } from '../../services/sorteo-data.service';

@Component({
  selector: 'app-video',
  imports: [],
  templateUrl: './video.html',
  styleUrl: './video.css',
})
export class Video implements OnInit, AfterViewInit {
  @ViewChild('videoElement', { static: true }) videoElement!: ElementRef<HTMLVideoElement>;

  itemId: number = 1;
  numbers: number[] = [];

  constructor(private route: ActivatedRoute, private router: Router, private sorteoDataService: SorteoDataService) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.itemId = +params.get('itemId')! || 1;
      this.numbers = this.sorteoDataService.getNumbers(this.itemId);
    });
  }

  ngAfterViewInit() {
    const video = this.videoElement.nativeElement;
    video.addEventListener('ended', () => {
      this.videoElement.nativeElement.classList.add('video-fade-out');
      setTimeout(() => {
        this.router.navigate(['/cards', this.itemId]);
      }, 1500);
    });
  }
}
