"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface BeautifulDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  icon?: LucideIcon;
  variant?: "default" | "danger" | "success" | "warning";
  className?: string;
}

export function BeautifulDialog({
  isOpen,
  onOpenChange,
  title,
  description,
  children,
  icon: Icon,
  variant = "default",
  className,
}: BeautifulDialogProps) {
  const variantStyles = {
    default: "bg-primary text-primary-foreground shadow-primary/20",
    danger: "bg-red-500 text-white shadow-red-500/20",
    success: "bg-green-500 text-white shadow-green-500/20",
    warning: "bg-amber-500 text-white shadow-amber-500/20",
    info: "bg-blue-500 text-white shadow-blue-500/20",
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "sm:max-w-[425px] rounded-3xl p-0 overflow-hidden border-0 shadow-2xl",
          className
        )}
      >
        <DialogHeader
          className={cn(
            "p-8 pb-6 relative overflow-hidden",
            variantStyles[variant]
          )}
        >
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/10 rounded-full blur-3xl" />

          <div className="flex items-center gap-4 relative z-10">
            {Icon && (
              <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl shadow-inner group transition-all">
                <Icon
                  size={28}
                  className="animate-in zoom-in-50 duration-300"
                />
              </div>
            )}
            <div>
              <DialogTitle className="text-2xl font-black italic tracking-tight leading-none mb-1">
                {title}
              </DialogTitle>
              {description && (
                <DialogDescription className="text-white/80 font-medium text-sm">
                  {description}
                </DialogDescription>
              )}
            </div>
          </div>
        </DialogHeader>
        <div className="p-8">{children}</div>
      </DialogContent>
    </Dialog>
  );
}
