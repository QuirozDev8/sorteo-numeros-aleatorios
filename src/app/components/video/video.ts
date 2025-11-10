import { Component, EventEmitter, Output, AfterViewInit, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-video',
  imports: [],
  templateUrl: './video.html',
  styleUrl: './video.css',
})
export class Video implements AfterViewInit {
  @ViewChild('videoElement', { static: true }) videoElement!: ElementRef<HTMLVideoElement>;
  @Output() videoEnded = new EventEmitter<void>();

  ngAfterViewInit() {
    const video = this.videoElement.nativeElement;
    video.addEventListener('ended', () => {
      this.videoEnded.emit();
    });
  }
}
