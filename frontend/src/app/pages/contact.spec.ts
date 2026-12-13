import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Contact } from './contact';

describe('Contact', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [Contact],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }),
  );

  it('does not send an empty form', () => {
    const page = TestBed.createComponent(Contact).componentInstance;
    page.submit();
    TestBed.inject(HttpTestingController).expectNone('/api/enquiries');
  });

  it('sends a valid form and shows the reference', () => {
    const page = TestBed.createComponent(Contact).componentInstance;
    page.form.patchValue({ name: 'Asha', email: 'asha@example.com', service: 'Not sure yet', message: 'We need 500 invoices entered.', consent: true });
    page.submit();
    TestBed.inject(HttpTestingController).expectOne('/api/enquiries').flush({ reference: 'KV-1' });
    expect(page.reference()).toBe('KV-1');
  });
});
