
import { Component, computed, inject, signal } from '@angular/core';

import { CertificateCard } from '../certificate-card/certificate-card';
import { LanguageService } from '../../services/language';

import { certificates } from '../../data/certificates';
import { CertificateCategory } from '../../models/certificate';

type Filter = CertificateCategory | 'all';

@Component({
  selector: 'app-certifications',
  imports: [CertificateCard],
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss'
})
export class Certifications {

  readonly languageService = inject(LanguageService);

  readonly filters: Filter[] = [
    'all',
    'security',
    'cloud',
    'development',
    'data',
    'agile'
  ];

  readonly selectedFilter = signal<Filter>('all');

  readonly filteredCertificates = computed(() => {
    const filter = this.selectedFilter();

    if (filter === 'all') {
      return certificates;
    }

    return certificates.filter(
      certificate => certificate.category === filter
    );
  });

  selectFilter(filter: Filter): void {
    this.selectedFilter.set(filter);
  }
}
