import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cta',
  imports: [RouterLink],
  template: `
    <section class="cta">
      <div class="wrap">
        <h2>Let's simplify your operations.</h2>
        <p>Send us your requirements. We will review them with sample data, define the scope and discuss a pilot.</p>
        <a class="btn" routerLink="/contact">Discuss your project</a>
      </div>
    </section>`,
})
export class Cta {}
