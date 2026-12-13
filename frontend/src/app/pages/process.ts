import { Component } from '@angular/core';
import { QUALITY, SECURITY, STEPS } from '../content';
import { Cta } from '../layout/cta';

@Component({
  selector: 'app-process',
  imports: [Cta],
  template: `
    <header class="wrap page-head"><h1>How we work</h1>
      <p class="lead">Clear requirements, organized execution and consistent delivery.</p></header>
    <section class="wrap section">
      <ol class="steps">@for (s of steps; track s.name) { <li><h3>{{ s.name }}</h3><p>{{ s.text }}</p></li> }</ol>
    </section>
    <section class="band"><div class="wrap section split even">
      <div><h2>Quality assurance</h2><ul class="ticks">@for (q of quality; track q) { <li>{{ q }}</li> }</ul>
        <p class="note">Quality standards and acceptance criteria are agreed with you before a project starts.</p></div>
      <div><h2>Data security and confidentiality</h2><p>Our intended operating practices include:</p>
        <ul class="ticks">@for (s of security; track s) { <li>{{ s }}</li> }</ul>
        <p class="note">Security arrangements are agreed based on the project and your requirements.</p></div>
    </div></section>
    <app-cta />`,
})
export class Process {
  readonly steps = STEPS;
  readonly quality = QUALITY;
  readonly security = SECURITY;
}
