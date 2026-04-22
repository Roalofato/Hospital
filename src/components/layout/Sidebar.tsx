"use client";

import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Users, CalendarCheck, Stethoscope, Hospital } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  {
    name: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Pacientes",
    href: "/patients",
    icon: Users,
  },
  {
    name: "Citas",
    href: "/appointments",
    icon: CalendarCheck,
  },
  {
    name: "Doctores",
    href: "/doctors",
    icon: Stethoscope,
  },
];

interface SidebarProps {
  onLinkClick?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onLinkClick }) => {
  const location = useLocation();

  return (
    <div className="flex flex-col h-full bg-sidebar rounded-r-xl shadow-lg p-4">
      <div className="flex items-center justify-center h-16 mb-6">
        <Hospital className="h-8 w-8 text-sidebar-primary" />
        <h1 className="text-2xl font-bold text-sidebar-primary ml-2">HMS</h1>
      </div>
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <Button
            key={item.name}
            asChild
            variant="ghost"
            className={cn(
              "w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded-lg px-4 py-2 transition-colors duration-200",
              location.pathname === item.href &&
                "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground",
            )}
            onClick={onLinkClick}
          >
            <Link to={item.href} className="flex items-center">
              <item.icon className="mr-3 h-5 w-5" />
              <span>{item.name}</span>
            </Link>
          </Button>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;