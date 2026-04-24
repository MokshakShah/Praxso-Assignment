
"use client"

import React from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavDropdownProps {
  label: string;
  items: string[];
}

export function NavDropdown({ label, items }: NavDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-1.5 py-2 text-sm font-bold transition-all hover:text-primary outline-none group">
        {label}
        <ChevronDown className="h-4 w-4 transition-transform duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:text-primary" />
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        className="transparent-dropdown p-3 min-w-[240px]" 
        align="start"
        sideOffset={12}
      >
        <div className="grid gap-1">
          {items.map((item) => (
            <DropdownMenuItem 
              key={item} 
              className="cursor-pointer text-primary/80 font-bold hover:bg-primary/5 focus:bg-primary/5 rounded-2xl px-5 py-4 transition-colors"
            >
              {item}
            </DropdownMenuItem>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
