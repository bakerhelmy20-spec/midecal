export type RecordCategory = 'تحاليل' | 'أشعة' | 'روشتات' | 'تقارير' | 'زيارة';
export type LabMarker = { name: string; value: string; unit?: string; referenceRange?: string; delta?: string; status?: 'طبيعي' | 'مرتفع' | 'منخفض' };
export type Medication = { id: string; name: string; dosage: string; frequency: string; prescriber: string; active: boolean; sourceRecordId?: string };
export type PatientSummary = { id: string; name: string; relation: string; birthDate: string; bloodType: string; allergies: string[]; emergencyContacts: number };
export type MedicalRecord = { id: string; patientId: string; category: RecordCategory; title: string; date: string; center: string; doctor: string; status: string; tags: string[]; notes: string; pages: number; labMarkers?: LabMarker[]; thumbnail?: string };
