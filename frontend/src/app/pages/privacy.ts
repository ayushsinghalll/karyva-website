import { Component } from '@angular/core';

@Component({
  selector: 'app-privacy',
  template: `
    <header class="wrap page-head"><h1>Privacy</h1></header>
    <section class="wrap section prose">
      <h2>What we collect</h2><p>The name, email, company, service and message you enter in the contact form.</p>
      <h2>Why we collect it</h2><p>To reply to your enquiry and discuss the work. We do not sell these details.</p>
      <h2>Your choices</h2><p>You can ask us to correct or delete your enquiry by replying to our email or using the contact form.</p>
    </section>`,
})
export class Privacy {}
