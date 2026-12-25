import type { MedicalRecord, PatientSummary } from '@/types/records';
export const mockPatients: PatientSummary[] = [{ id: 'p-1', name: 'أحمد محمد', relation: 'رب الأسرة', bloodType: 'O+' }];
export const mockRecords: MedicalRecord[] = [{ id: 'r-1', patientId: 'p-1', category: 'زيارة', title: 'زيارة الطبيب العام', date: '2026-01-15', notes: 'متابعة دورية' }];
