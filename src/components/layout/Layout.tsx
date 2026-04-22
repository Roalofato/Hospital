"use client";

import React from "react";
import { Outlet, useOutletContext } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useIsMobile } from "@/hooks/use-mobile";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Patient } from "@/types/patient";
import { Doctor } from "@/types/doctor";

interface LayoutProps {
  patients: Patient[];
  handleAddPatient: (patient: Omit<Patient, "id">) => void;
  handleEditPatient: (patient: Patient) => void;
  handleDeletePatient: (id: string) => void;
  doctors: Doctor[];
  handleAddDoctor: (doctor: Omit<Doctor, "id">) => void;
  handleEditDoctor: (doctor: Doctor) => void;
  handleDeleteDoctor: (id: string) => void;
}

type OutletContextType = LayoutProps;

const Layout: React.FC<LayoutProps> = (props) => {
  const isMobile = useIsMobile();
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar para escritorio */}
      {!isMobile && (
        <aside className="w-64 flex-shrink-0 p-4">
          <Sidebar />
        </aside>
      )}

      <div className="flex flex-col flex-1">
        {/* Encabezado para móvil */}
        {isMobile && (
          <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-card px-4 sm:px-6 rounded-b-xl shadow-sm">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 md:hidden rounded-full"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="flex flex-col p-0 w-64">
                <Sidebar onLinkClick={() => setIsSheetOpen(false)} />
              </SheetContent>
            </Sheet>
            <div className="flex items-center justify-center flex-1">
              <h1 className="text-xl font-bold text-foreground">HMS</h1>
            </div>
          </header>
        )}

        {/* Contenido principal */}
        <main className="flex-1 p-4 sm:p-6">
          <Outlet context={props} />
        </main>
      </div>
    </div>
  );
};

export default Layout;

export function useSharedData() {
  return useOutletContext<OutletContextType>();
}