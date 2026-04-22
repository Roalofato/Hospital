"use client";

import React from "react";

const Appointments: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground mb-6">Gestión de Citas</h1>
      <p className="text-lg text-muted-foreground">
        Aquí podrás programar, ver y gestionar las citas de los pacientes con los doctores.
      </p>
      {/* Futuro calendario de citas, lista de citas, etc. */}
    </div>
  );
};

export default Appointments;