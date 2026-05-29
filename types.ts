export type RoleType = 'formando' | 'formador' | 'outras';

export type CertificateStatus = 'yes' | 'no' | 'pending';

export interface FormacaoEntry {
  id: string;
  role: RoleType;
  title: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  hours: number;
  location: string;
  description: string;
  hasCertificate: CertificateStatus;
  certificateRef?: string; // Reference number or location notes
  clinicalDiary: string; // Reflective journal entry / notes
  specialty: string; // Nursing category
  credits?: string; // Credits of professional development
  createdAt: string;
}

export interface MetricSummary {
  totalHours: number;
  formandoHours: number;
  formadorHours: number;
  outrasHours: number;
  certifiedCount: number;
  pendingCount: number;
  totalEntries: number;
}
