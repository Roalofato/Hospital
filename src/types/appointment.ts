export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string; // Formato YYYY-MM-DD
  time: string; // Formato HH:MM
  reason: string;
}