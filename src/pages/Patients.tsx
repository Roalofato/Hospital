"use client";

import React from "react";

const Patients: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground mb-6">Gestión de Pacientes</h1>
      <p className="text-lg text-muted-foreground">
        Aquí podrás ver y gestionar la información de todos los pacientes.
      </p>
      {/* Futura tabla de pacientes, formulario de añadir paciente, etc. */}
    </div>
  );
};

export default Patients;