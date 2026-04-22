import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Appointments from "./pages/Appointments";
import Doctors from "./pages/Doctors";
import NotFound from "./pages/NotFound";
import { Patient } from "./types/patient";
import { Doctor } from "./types/doctor";

const queryClient = new QueryClient();

const App = () => {
  const [patients, setPatients] = React.useState<Patient[]>([]);
  const [doctors, setDoctors] = React.useState<Doctor[]>([]);

  const handleAddPatient = (newPatientData: Omit<Patient, "id">) => {
    const newPatient: Patient = {
      id: crypto.randomUUID(),
      ...newPatientData,
    };
    setPatients((prev) => [...prev, newPatient]);
  };

  const handleEditPatient = (updatedPatientData: Patient) => {
    setPatients((prev) =>
      prev.map((p) => (p.id === updatedPatientData.id ? updatedPatientData : p))
    );
  };

  const handleDeletePatient = (id: string) => {
    setPatients((prev) => prev.filter((p) => p.id !== id));
  };

  const handleAddDoctor = (newDoctorData: Omit<Doctor, "id">) => {
    const newDoctor: Doctor = {
      id: crypto.randomUUID(),
      ...newDoctorData,
    };
    setDoctors((prev) => [...prev, newDoctor]);
  };

  const handleEditDoctor = (updatedDoctorData: Doctor) => {
    setDoctors((prev) =>
      prev.map((d) => (d.id === updatedDoctorData.id ? updatedDoctorData : d))
    );
  };

  const handleDeleteDoctor = (id: string) => {
    setDoctors((prev) => prev.filter((d) => d.id !== id));
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <Layout
                  patients={patients}
                  handleAddPatient={handleAddPatient}
                  handleEditPatient={handleEditPatient}
                  handleDeletePatient={handleDeletePatient}
                  doctors={doctors}
                  handleAddDoctor={handleAddDoctor}
                  handleEditDoctor={handleEditDoctor}
                  handleDeleteDoctor={handleDeleteDoctor}
                />
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="patients" element={<Patients />} />
              <Route path="appointments" element={<Appointments />} />
              <Route path="doctors" element={<Doctors />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;