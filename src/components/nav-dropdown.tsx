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
      <DropdownMenuTrigger className="flex items-center gap-1 py-2 text-sm font-medium transition-colors hover:text-primary outline-none group">
        {label}
        <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        className="transparent-dropdown p-2 min-w-[200px]" 
        align="start"
        sideOffset={10}
      >
        {items.map((item) => (
          <DropdownMenuItem 
            key={item} 
            className="cursor-pointer text-black font-medium hover:bg-black/5 focus:bg-black/5 rounded-md px-4 py-3"
          >
            {item}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
