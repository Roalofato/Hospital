"use client";

import React from "react";

const Doctors: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground mb-6">Gestión de Doctores</h1>
      <p className="text-lg text-muted-foreground">
        Aquí podrás gestionar la información de los doctores y su disponibilidad.
      </p>
      {/* Futura tabla de doctores, formulario de añadir doctor, etc. */}
    </div>
  );
};

export default Doctors;