
import { Component, inject, signal } from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {

  readonly languageService = inject(LanguageService);
  private readonly fb = inject(FormBuilder);

  readonly isSending = signal(false);
  readonly status = signal<'idle' | 'success' | 'error'>('idle');

  readonly contactForm = this.fb.nonNullable.group({
    email: ['', [
      Validators.required,
      Validators.email
    ]],
    message: ['', [
      Validators.required,
      Validators.minLength(10)
    ]]
  });

  async onSubmit(): Promise<void> {

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    if (this.isSending()) return;

    this.isSending.set(true);
    this.status.set('idle');

    const { email, message } = this.contactForm.getRawValue();

    const formData = new URLSearchParams({
      'form-name': 'portfolio-contact',
      'email': email,
      'message': message,
      'bot-field': ''
    });

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formData.toString()
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      this.status.set('success');
      this.contactForm.reset();

    } catch (error) {
      console.error('Contact form error:', error);
      this.status.set('error');

    } finally {
      this.isSending.set(false);
    }
  }
}
