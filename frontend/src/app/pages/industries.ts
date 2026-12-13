import { Component } from '@angular/core';
import { INDUSTRIES } from '../content';
import { Cta } from '../layout/cta';

@Component({
  selector: 'app-industries',
  imports: [Cta],
  template: `
    <header class="wrap page-head"><h1>Industries we support</h1>
      <p class="lead">Our services can be adapted to businesses across many industries.</p></header>
    <section class="wrap section">
      <dl class="rows">@for (i of industries; track i.name) { <div><dt>{{ i.name }}</dt><dd>{{ i.text }}</dd></div> }</dl>
    </section>
    <app-cta />`,
})
export class Industries { readonly industries = INDUSTRIES; }
