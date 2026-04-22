"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import DoctorForm from "@/components/doctors/DoctorForm";
import DoctorTable from "@/components/doctors/DoctorTable";
import { Doctor } from "@/types/doctor";
import { showSuccess } from "@/utils/toast";

const Doctors: React.FC = () => {
  const [doctors, setDoctors] = React.useState<Doctor[]>([]);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [editingDoctor, setEditingDoctor] = React.useState<Doctor | undefined>(undefined);

  const handleAddDoctor = (newDoctorData: Omit<Doctor, "id">) => {
    const newDoctor: Doctor = {
      id: crypto.randomUUID(), // Generar un ID único
      ...newDoctorData,
    };
    setDoctors((prev) => [...prev, newDoctor]);
    showSuccess("Doctor añadido con éxito.");
  };

  const handleEditDoctor = (updatedDoctorData: Omit<Doctor, "id">) => {
    if (!editingDoctor) return;

    setDoctors((prev) =>
      prev.map((d) => (d.id === editingDoctor.id ? { ...d, ...updatedDoctorData, id: d.id } : d))
    );
    setEditingDoctor(undefined);
    showSuccess("Doctor actualizado con éxito.");
  };

  const handleDeleteDoctor = (id: string) => {
    setDoctors((prev) => prev.filter((d) => d.id !== id));
    showSuccess("Doctor eliminado con éxito.");
  };

  const openEditDialog = (doctor: Doctor) => {
    setEditingDoctor(doctor);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingDoctor(undefined);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-foreground">Gestión de Doctores</h1>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingDoctor(undefined)} className="rounded-md">
              <PlusCircle className="mr-2 h-5 w-5" />
              Añadir Doctor
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] rounded-xl">
            <DialogHeader>
              <DialogTitle>{editingDoctor ? "Editar Doctor" : "Añadir Nuevo Doctor"}</DialogTitle>
            </DialogHeader>
            <DoctorForm
              onSubmit={editingDoctor ? handleEditDoctor : handleAddDoctor}
              onClose={closeForm}
              initialData={editingDoctor}
            />
          </DialogContent>
        </Dialog>
      </div>

      <p className="text-lg text-muted-foreground">
        Aquí podrás ver, añadir, editar y eliminar la información de todos los doctores.
      </p>

      <DoctorTable doctors={doctors} onEdit={openEditDialog} onDelete={handleDeleteDoctor} />
    </div>
  );
};

export default Doctors;