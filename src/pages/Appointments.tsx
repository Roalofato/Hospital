"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import AppointmentForm from "@/components/appointments/AppointmentForm";
import AppointmentTable from "@/components/appointments/AppointmentTable";
import { Appointment } from "@/types/appointment";
import { showSuccess } from "@/utils/toast";
import { useSharedData } from "@/components/layout/Layout"; // Importar el hook para el contexto

const Appointments: React.FC = () => {
  const { patients, doctors } = useSharedData();
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [editingAppointment, setEditingAppointment] = React.useState<Appointment | undefined>(undefined);

  const handleAddAppointment = (newAppointmentData: Omit<Appointment, "id">) => {
    const newAppointment: Appointment = {
      id: crypto.randomUUID(), // Generar un ID único
      ...newAppointmentData,
    };
    setAppointments((prev) => [...prev, newAppointment]);
    showSuccess("Cita añadida con éxito.");
  };

  const handleEditAppointment = (updatedAppointmentData: Omit<Appointment, "id">) => {
    if (!editingAppointment) return;

    setAppointments((prev) =>
      prev.map((a) => (a.id === editingAppointment.id ? { ...a, ...updatedAppointmentData, id: a.id } : a))
    );
    setEditingAppointment(undefined);
    showSuccess("Cita actualizada con éxito.");
  };

  const handleDeleteAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
    showSuccess("Cita eliminada con éxito.");
  };

  const openEditDialog = (appointment: Appointment) => {
    setEditingAppointment(appointment);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingAppointment(undefined);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-foreground">Gestión de Citas</h1>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingAppointment(undefined)} className="rounded-md">
              <PlusCircle className="mr-2 h-5 w-5" />
              Programar Cita
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] rounded-xl">
            <DialogHeader>
              <DialogTitle>{editingAppointment ? "Editar Cita" : "Programar Nueva Cita"}</DialogTitle>
            </DialogHeader>
            <AppointmentForm
              onSubmit={editingAppointment ? handleEditAppointment : handleAddAppointment}
              onClose={closeForm}
              initialData={editingAppointment}
              patients={patients}
              doctors={doctors}
            />
          </DialogContent>
        </Dialog>
      </div>

      <p className="text-lg text-muted-foreground">
        Aquí podrás programar, ver y gestionar las citas de los pacientes con los doctores.
      </p>

      <AppointmentTable
        appointments={appointments}
        patients={patients}
        doctors={doctors}
        onEdit={openEditDialog}
        onDelete={handleDeleteAppointment}
      />
    </div>
  );
};

export default Appointments;