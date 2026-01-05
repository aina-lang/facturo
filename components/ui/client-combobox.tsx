"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Loader2, Plus, User } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { searchCustomers } from "@/lib/actions"; // Updated
import { CreateClientDialog } from "@/components/modals/create-client-dialog";

interface Client {
  id: string;
  name: string;
  email: string;
}

interface ClientComboboxProps {
  value?: string;
  onSelect: (clientId: string) => void;
}

export function ClientCombobox({ value, onSelect }: ClientComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [clients, setClients] = React.useState<Client[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");

  // Fetch initial or filtered clients
  React.useEffect(() => {
    let active = true;
    setLoading(true);

    const timer = setTimeout(() => {
      // Logic updated to use searchCustomers
      searchCustomers(searchQuery).then((data) => {
        if (active) {
          setClients(data);
          setLoading(false);
        }
      });
    }, 300);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [searchQuery]);

  const selectedClient = clients.find((client) => client.id === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full h-14 justify-between text-lg rounded-2xl border-primary/10"
        >
          {selectedClient ? (
            <span className="flex items-center gap-2">
              <User size={18} className="text-primary" />
              {selectedClient.name}{" "}
              <span className="text-muted-foreground text-sm">
                ({selectedClient.email})
              </span>
            </span>
          ) : (
            <span className="text-muted-foreground">
              Sélectionner un client...
            </span>
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[400px] p-0 rounded-xl" align="start">
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Rechercher un client..."
            onValueChange={setSearchQuery}
            value={searchQuery}
          />
          <CommandList>
            {loading && (
              <div className="flex items-center justify-center py-4 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Chargement...
              </div>
            )}
            {!loading && clients.length === 0 && (
              <CommandEmpty>Aucun client trouvé.</CommandEmpty>
            )}
            <CommandGroup heading="Clients récents">
              {clients.map((client) => (
                <CommandItem
                  key={client.id}
                  value={client.id}
                  onSelect={(currentValue) => {
                    onSelect(client.id);
                    setOpen(false);
                  }}
                  className="cursor-pointer py-3"
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4 text-primary",
                      value === client.id ? "opacity-100" : "opacity-0"
                    )}
                  />
                  <div className="flex flex-col">
                    <span className="font-bold">{client.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {client.email}
                    </span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
            <div className="p-2">
              <CreateClientDialog
                onClientCreated={(newClient: any) => {
                  setClients((prev) => [newClient, ...prev]);
                  onSelect(newClient.id);
                  setOpen(false);
                }}
                trigger={
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-primary font-bold"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Créer un nouveau client
                  </Button>
                }
              />
            </div>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
