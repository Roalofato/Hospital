export interface Patient {
  id: string;
  name: string;
  lastName: string;
  dateOfBirth: string; // Formato YYYY-MM-DD
  gender: "male" | "female" | "other";
  contactNumber: string;
  email: string;
}