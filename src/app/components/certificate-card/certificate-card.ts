
import { Component, input } from '@angular/core';
import { Certificate } from '../../models/certificate';

interface CertificateLabels {
  issued: string;
  expires: string;
  notSpecified: string;
  viewCertificate: string;
  verify: string;
}

@Component({
  selector: 'app-certificate-card',
  imports: [],
  templateUrl: './certificate-card.html',
  styleUrl: './certificate-card.scss'
})
export class CertificateCard {

  readonly certificate = input.required<Certificate>();
  readonly labels = input.required<CertificateLabels>();
  readonly language = input.required<'es' | 'en'>();

  formatDate(value: string): string {
    const date = new Date(`${value}T00:00:00Z`);

    return new Intl.DateTimeFormat(
      this.language() === 'es' ? 'es-MX' : 'en-US',
      {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC'
      }
    ).format(date);
  }
}
