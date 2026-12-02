export type CertificateCategory = 'security' | 'cloud' | 'development' | 'data' | 'agile';
export type CertificateKind = 'professional' | 'course';

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  category: CertificateCategory;
  kind: CertificateKind;
  issuedAt: string; // YYYY-MM-DD
  expiresAt: string | null; // null = no expiry stated in document
  image: string;
  pdfUrl: string;
  verificationUrl: string; // add only a verified credential URL
}
