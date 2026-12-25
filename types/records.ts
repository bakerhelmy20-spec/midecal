export type RecordCategory = 'زيارة' | 'تحليل' | 'دواء' | 'تطعيم' | 'تقرير';
export type LabMarker = { name: string; value: string; unit?: string; referenceRange?: string; status?: 'طبيعي' | 'مرتفع' | 'منخفض' };
export type Medication = { name: string; dosage: string; frequency: string; startDate?: string; endDate?: string };
export type PatientSummary = { id: string; name: string; relation: string; birthDate?: string; bloodType?: string; allergies?: string[] };
export type MedicalRecord = { id: string; patientId: string; category: RecordCategory; title: string; date: string; notes?: string; labMarkers?: LabMarker[]; medications?: Medication[] };
