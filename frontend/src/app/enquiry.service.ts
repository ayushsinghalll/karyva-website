import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface Enquiry {
  name: string; email: string; company: string; service: string; message: string;
  consent: boolean; website: string;
}

@Injectable({ providedIn: 'root' })
export class EnquiryService {
  private readonly http = inject(HttpClient);
  send(enquiry: Enquiry) {
    return this.http.post<{ reference: string }>('/api/enquiries', enquiry);
  }
}
