"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Appointment } from "@/types/appointment";
import { Patient } from "@/types/patient";
import { Doctor } from "@/types/doctor";
import { showSuccess, showError } from "@/utils/toast";

const appointmentFormSchema = z.object({
  patientId: z.string().min(1, { message: "Selecciona un paciente." }),
  doctorId: z.string().min(1, { message: "Selecciona un doctor." }),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
    message: "La fecha debe estar en formato YYYY-MM-DD.",
  }),
  time: z.string().regex(/^\d{2}:\d{2}$/, {
    message: "La hora debe estar en formato HH:MM.",
  }),
  reason: z.string().min(5, {
    message: "La razón de la cita debe tener al menos 5 caracteres.",
  }),
});

interface AppointmentFormProps {
  onSubmit: (appointment: Omit<Appointment, "id">) => void;
  onClose: () => void;
  initialData?: Appointment;
  patients: Patient[];
  doctors: Doctor[];
}

const AppointmentForm: React.FC<AppointmentFormProps> = ({
  onSubmit,
  onClose,
  initialData,
  patients,
  doctors,
}) => {
  const form = useForm<z.infer<typeof appointmentFormSchema>>({
    resolver: zodResolver(appointmentFormSchema),
    defaultValues: initialData || {
      patientId: "",
      doctorId: "",
      date: "",
      time: "",
      reason: "",
    },
  });

  const handleSubmit = (values: z.infer<typeof appointmentFormSchema>) => {
    try {
      onSubmit(values);
      showSuccess("Cita guardada exitosamente.");
      form.reset();
      onClose();
    } catch (error) {
      showError("Error al guardar la cita.");
      console.error("Error saving appointment:", error);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6 p-4">
        <FormField
          control={form.control}
          name="patientId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Paciente</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="rounded-md">
                    <SelectValue placeholder="Selecciona un paciente" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {patients.map((patient) => (
                    <SelectItem key={patient.id} value={patient.id}>
                      {patient.name} {patient.lastName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="doctorId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Doctor</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="rounded-md">
                    <SelectValue placeholder="Selecciona un doctor" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {doctors.map((doctor) => (
                    <SelectItem key={doctor.id} value={doctor.id}>
                      Dr. {doctor.name} {doctor.lastName} ({doctor.specialty})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fecha</FormLabel>
              <FormControl>
                <Input type="date" {...field} className="rounded-md" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="time"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Hora</FormLabel>
              <FormControl>
                <Input type="time" {...field} className="rounded-md" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="reason"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Razón de la Cita</FormLabel>
              <FormControl>
                <Input placeholder="Motivo de la cita" {...field} className="rounded-md" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end space-x-2">
          <Button type="button" variant="outline" onClick={onClose} className="rounded-md">
            Cancelar
          </Button>
          <Button type="submit" className="rounded-md">
            Guardar Cita
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default AppointmentForm;