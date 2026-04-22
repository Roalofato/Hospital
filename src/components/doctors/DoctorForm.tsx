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
import { Doctor } from "@/types/doctor";
import { showSuccess, showError } from "@/utils/toast";

const doctorFormSchema = z.object({
  name: z.string().min(2, {
    message: "El nombre debe tener al menos 2 caracteres.",
  }),
  lastName: z.string().min(2, {
    message: "El apellido debe tener al menos 2 caracteres.",
  }),
  specialty: z.string().min(2, {
    message: "La especialidad debe tener al menos 2 caracteres.",
  }),
  contactNumber: z.string().min(10, {
    message: "El número de contacto debe tener al menos 10 dígitos.",
  }),
  email: z.string().email({
    message: "Por favor, introduce un correo electrónico válido.",
  }),
});

interface DoctorFormProps {
  onSubmit: (doctor: Omit<Doctor, "id">) => void;
  onClose: () => void;
  initialData?: Doctor;
}

const DoctorForm: React.FC<DoctorFormProps> = ({ onSubmit, onClose, initialData }) => {
  const form = useForm<z.infer<typeof doctorFormSchema>>({
    resolver: zodResolver(doctorFormSchema),
    defaultValues: initialData || {
      name: "",
      lastName: "",
      specialty: "",
      contactNumber: "",
      email: "",
    },
  });

  const handleSubmit = (values: z.infer<typeof doctorFormSchema>) => {
    try {
      onSubmit(values);
      showSuccess("Doctor guardado exitosamente.");
      form.reset();
      onClose();
    } catch (error) {
      showError("Error al guardar el doctor.");
      console.error("Error saving doctor:", error);
    }
  };

  const specialties = [
    "Cardiología", "Dermatología", "Endocrinología", "Gastroenterología",
    "Medicina General", "Neurología", "Pediatría", "Psiquiatría",
    "Radiología", "Cirugía", "Urología", "Oftalmología", "Otorrinolaringología"
  ];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6 p-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre</FormLabel>
              <FormControl>
                <Input placeholder="Nombre del doctor" {...field} className="rounded-md" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="lastName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Apellido</FormLabel>
              <FormControl>
                <Input placeholder="Apellido del doctor" {...field} className="rounded-md" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="specialty"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Especialidad</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="rounded-md">
                    <SelectValue placeholder="Selecciona la especialidad" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {specialties.map((specialty) => (
                    <SelectItem key={specialty} value={specialty}>
                      {specialty}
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
          name="contactNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Número de Contacto</FormLabel>
              <FormControl>
                <Input placeholder="Ej: 1234567890" {...field} className="rounded-md" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Correo Electrónico</FormLabel>
              <FormControl>
                <Input type="email" placeholder="ejemplo@dominio.com" {...field} className="rounded-md" />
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
            Guardar Doctor
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default DoctorForm;