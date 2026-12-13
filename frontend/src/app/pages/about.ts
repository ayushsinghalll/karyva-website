import { Component } from '@angular/core';
import { REASONS } from '../content';
import { Cta } from '../layout/cta';

@Component({
  selector: 'app-about',
  imports: [Cta],
  template: `
    <header class="wrap page-head"><h1>About KARYVA</h1>
      <p class="lead">A business process outsourcing and business support company that helps businesses simplify routine operations, improve data accuracy and manage administrative workloads.</p></header>
    <section class="wrap section">
      <p class="prose">We provide structured, reliable and flexible outsourcing support for repetitive tasks, data management, document processing and back-office workflows. Our approach combines process discipline, attention to detail, quality control and responsive communication, so you can focus on your core business.</p>
      <div class="grid two">
        <div class="panel"><h2>Mission</h2><p>To simplify business operations through dependable service, accurate execution and continuous improvement.</p></div>
        <div class="panel"><h2>Vision</h2><p>To become a trusted global business operations partner known for reliability, precision and long-term client relationships.</p></div>
      </div>
    </section>
    <section class="wrap section">
      <h2>Why KARYVA</h2>
      <div class="grid three">@for (r of reasons; track r.name) { <div class="item"><h3>{{ r.name }}</h3><p>{{ r.text }}</p></div> }</div>
    </section>
    <app-cta />`,
})
export class About { readonly reasons = REASONS; }
