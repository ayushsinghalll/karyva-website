import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SITE } from './site.config';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout/shell.html',
})
export class App {
  readonly site = SITE;
  readonly year = new Date().getFullYear();
  readonly menuOpen = signal(false);
  readonly links = [
    { path: '/services', label: 'Services' },
    { path: '/industries', label: 'Industries' },
    { path: '/how-we-work', label: 'How we work' },
    { path: '/about', label: 'About' },
  ];
}
