import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SERVICES } from '../content';
import { EnquiryService } from '../enquiry.service';
import { SITE } from '../site.config';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <header class="wrap page-head"><h1>Discuss your project</h1>
      <p class="lead">Tell us the task, the volume and the timeline. Please do not include confidential data in this form.</p></header>
    <section class="wrap section split">
      @if (reference()) {
        <div class="panel" role="status">
          <h2>Enquiry received</h2>
          <p>Your reference is <strong>{{ reference() }}</strong>. We will reply to the email address you gave.</p>
          <button class="btn" type="button" (click)="reference.set('')">Send another enquiry</button>
        </div>
      } @else {
        <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
          <label for="name">Your name</label>
          <input id="name" formControlName="name" autocomplete="name" maxlength="100">
          @if (invalid('name')) { <p class="error">Enter your name.</p> }

          <label for="email">Work email</label>
          <input id="email" type="email" formControlName="email" autocomplete="email" maxlength="150">
          @if (invalid('email')) { <p class="error">Enter an email address like name@company.com.</p> }

          <label for="company">Company (optional)</label>
          <input id="company" formControlName="company" autocomplete="organization" maxlength="150">

          <label for="service">Service needed</label>
          <select id="service" formControlName="service">
            <option value="">Choose a service</option>
            @for (s of services; track s.id) { <option [value]="s.name">{{ s.name }}</option> }
            <option value="Not sure yet">Not sure yet</option>
          </select>
          @if (invalid('service')) { <p class="error">Choose a service.</p> }

          <label for="message">Your requirement</label>
          <textarea id="message" rows="6" formControlName="message" maxlength="3000"></textarea>
          @if (invalid('message')) { <p class="error">Describe the work in at least 20 characters.</p> }

          <input class="trap" formControlName="website" tabindex="-1" autocomplete="off" aria-hidden="true">

          <label class="check"><input type="checkbox" formControlName="consent">
            <span>I agree that KARYVA may use these details to reply to me. <a routerLink="/privacy">Privacy</a></span></label>
          @if (invalid('consent')) { <p class="error">Tick the box so we can reply to you.</p> }

          @if (failure()) { <p class="error" role="alert">{{ failure() }}</p> }
          <button class="btn" type="submit" [disabled]="sending()">{{ sending() ? 'Sending…' : 'Send enquiry' }}</button>
        </form>
      }
      <aside class="panel">
        <h2>What happens next</h2>
        <ol><li>We review your requirement.</li><li>We ask for sample data if needed.</li><li>We define scope, timeline and pricing.</li><li>Where useful, we run a small pilot.</li></ol>
        @if (site.email) { <p>Email: <a [href]="'mailto:' + site.email">{{ site.email }}</a></p> }
        <p>{{ site.location }}</p>
      </aside>
    </section>`,
})
export class Contact {
  private readonly api = inject(EnquiryService);
  private readonly fb = inject(NonNullableFormBuilder);
  readonly services = SERVICES;
  readonly site = SITE;
  readonly sending = signal(false);
  readonly reference = signal('');
  readonly failure = signal('');

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(/.*\S.*/)]],
    email: ['', [Validators.required, Validators.email]],
    company: [''],
    service: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(20)]],
    consent: [false, Validators.requiredTrue],
    website: [''],
  });

  invalid(name: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[name];
    return c.invalid && c.touched;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sending.set(true);
    this.failure.set('');
    this.api.send(this.form.getRawValue()).subscribe({
      next: (res) => {
        this.reference.set(res.reference);
        this.form.reset();
        this.sending.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.failure.set(
          err.status === 429 ? 'Too many enquiries from this connection. Try again in a few minutes.'
          : err.status === 400 ? 'Some details were not accepted. Check the fields and send again.'
          : 'Your enquiry was not sent. Check your connection and try again.');
        this.sending.set(false);
      },
    });
  }
}
