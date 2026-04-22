"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import PatientForm from "@/components/patients/PatientForm";
import PatientTable from "@/components/patients/PatientTable";
import { Patient } from "@/types/patient";
import { showSuccess, showError } from "@/utils/toast";
import { useSharedData } from "@/components/layout/Layout"; // Importar el hook para el contexto

const Patients: React.FC = () => {
  const { patients, handleAddPatient, handleEditPatient, handleDeletePatient } = useSharedData();
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [editingPatient, setEditingPatient] = React.useState<Patient | undefined>(undefined);

  const onSubmitPatient = (patientData: Omit<Patient, "id">) => {
    if (editingPatient) {
      handleEditPatient({ ...patientData, id: editingPatient.id });
      showSuccess("Paciente actualizado con éxito.");
    } else {
      handleAddPatient(patientData);
      showSuccess("Paciente añadido con éxito.");
    }
    closeForm();
  };

  const openEditDialog = (patient: Patient) => {
    setEditingPatient(patient);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingPatient(undefined);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-foreground">Gestión de Pacientes</h1>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingPatient(undefined)} className="rounded-md">
              <PlusCircle className="mr-2 h-5 w-5" />
              Añadir Paciente
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] rounded-xl">
            <DialogHeader>
              <DialogTitle>{editingPatient ? "Editar Paciente" : "Añadir Nuevo Paciente"}</DialogTitle>
            </DialogHeader>
            <PatientForm
              onSubmit={onSubmitPatient}
              onClose={closeForm}
              initialData={editingPatient}
            />
          </DialogContent>
        </Dialog>
      </div>

      <p className="text-lg text-muted-foreground">
        Aquí podrás ver, añadir, editar y eliminar la información de todos los pacientes.
      </p>

      <PatientTable patients={patients} onEdit={openEditDialog} onDelete={handleDeletePatient} />
    </div>
  );
};

export default Patients;