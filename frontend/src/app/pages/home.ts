import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ENGAGEMENTS, REASONS, SERVICES, STEPS } from '../content';
import { Cta } from '../layout/cta';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Cta],
  template: `
    <section class="hero">
      <div class="wrap hero-grid">
        <div>
          <h1>Reliable business operations. Delivered with precision.</h1>
          <p class="lead">Data entry, data processing, back-office operations and business support, so your team can stay on core work.</p>
          <div class="actions">
            <a class="btn" routerLink="/contact">Discuss your project</a>
            <a class="btn ghost" routerLink="/services">See our services</a>
          </div>
        </div>
        <figure class="sheet">
          <div class="toggle" role="group" aria-label="Sample data view">
            <button type="button" [attr.aria-pressed]="!clean()" (click)="clean.set(false)">As received</button>
            <button type="button" [attr.aria-pressed]="clean()" (click)="clean.set(true)">After cleanup</button>
          </div>
          <div class="scroll">
            <table>
              <thead><tr><th>Name</th><th>City</th><th>Invoice date</th><th>Check</th></tr></thead>
              <tbody>
                @for (r of rows; track $index) {
                  @let v = clean() ? r.after : r.before;
                  <tr><td>{{ v[0] }}</td><td>{{ v[1] }}</td><td>{{ v[2] }}</td>
                    <td><span class="tag" [class.ok]="clean() && !r.flag" [class.warn]="!clean() || r.flag">{{ clean() ? r.result : 'Unchecked' }}</span></td></tr>
                }
              </tbody>
            </table>
          </div>
          <figcaption>Illustrative sample using fictional data.</figcaption>
        </figure>
      </div>
    </section>

    <section class="wrap section">
      <h2>What we do</h2>
      <div class="grid two">
        @for (s of services; track s.id) {
          <a class="card" routerLink="/services" [fragment]="s.id">
            <h3>{{ s.name }}</h3><p>{{ s.summary }}</p><span class="more">View tasks and deliverables</span>
          </a>
        }
      </div>
    </section>

    <section class="band">
      <div class="wrap section">
        <h2>How a project runs</h2>
        <ol class="flow">
          @for (s of steps; track s.name) { <li>{{ s.name }}</li> }
        </ol>
        <a routerLink="/how-we-work">Read about each step and our quality checks</a>
      </div>
    </section>

    <section class="wrap section">
      <h2>Why KARYVA</h2>
      <div class="grid three">
        @for (r of reasons; track r.name) { <div class="item"><h3>{{ r.name }}</h3><p>{{ r.text }}</p></div> }
      </div>
    </section>

    <section class="wrap section">
      <h2>Ways to work with us</h2>
      <dl class="rows">
        @for (e of engagements; track e.name) { <div><dt>{{ e.name }}</dt><dd>{{ e.text }}</dd></div> }
      </dl>
      <p class="note">Engagement terms, availability, pricing and delivery timelines are agreed before work starts.</p>
    </section>
    <app-cta />
  `,
})
export class Home {
  readonly services = SERVICES;
  readonly steps = STEPS;
  readonly reasons = REASONS;
  readonly engagements = ENGAGEMENTS;
  readonly clean = signal(true);
  readonly rows = [
    { before: ['  asha VERMA', 'bombay', '3/7/26'], after: ['Asha Verma', 'Mumbai', '2026-07-03'], result: 'Valid', flag: false },
    { before: ['Ravi  kumar', 'Bengaluru ', '12-08-2026'], after: ['Ravi Kumar', 'Bengaluru', '2026-08-12'], result: 'Valid', flag: false },
    { before: ['Asha Verma', 'Mumbai', '03 Jul 26'], after: ['Asha Verma', 'Mumbai', '2026-07-03'], result: 'Duplicate', flag: true },
    { before: ['Meera Nair', 'kochi', '31/02/2026'], after: ['Meera Nair', 'Kochi', 'Needs review'], result: 'Exception', flag: true },
  ];
}
