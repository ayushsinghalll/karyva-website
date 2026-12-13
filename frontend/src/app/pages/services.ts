import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SAMPLES, SERVICES } from '../content';
import { Cta } from '../layout/cta';

@Component({
  selector: 'app-services',
  imports: [Cta, RouterLink],
  template: `
    <header class="wrap page-head"><h1>Services</h1>
      <p class="lead">Structured support for repetitive tasks, data management, document processing and back-office workflows.</p>
      <p class="jump">@for (s of services; track s.id) { <a routerLink="/services" [fragment]="s.id">{{ s.name }}</a> }</p>
    </header>
    @for (s of services; track s.id) {
      <section class="wrap section service" [id]="s.id">
        <h2><span class="ref">{{ s.code }}</span> {{ s.name }}</h2>
        <p>{{ s.summary }}</p>
        <div class="split">
          <div><h3>What we do</h3><ul class="ticks cols2">@for (t of s.tasks; track t) { <li>{{ t }}</li> }</ul></div>
          <div class="panel"><h3>What you receive</h3><ul class="ticks">@for (d of s.deliverables; track d) { <li>{{ d }}</li> }</ul></div>
        </div>
      </section>
    }
    <section class="band"><div class="wrap section">
      <h2>Demonstration projects</h2>
      <ul class="ticks cols2">@for (s of samples; track s) { <li>{{ s }}</li> }</ul>
      <p class="note">Demonstrations use fictional or anonymized data to illustrate our workflows.</p>
    </div></section>
    <app-cta />`,
})
export class Services {
  readonly services = SERVICES;
  readonly samples = SAMPLES;
}
