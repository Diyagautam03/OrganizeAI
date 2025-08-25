"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function DropdownMenuRadioGroupDemo({ ...props }) {
  const status = {
    inprogress: "In progress",
    upcoming: "Upcoming",
    completed: "Completed",
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">{status[props.value]}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>status</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup {...props}>
          {Object.entries(status).map(([uninqueKey, value]) => (
            <DropdownMenuRadioItem key={uninqueKey} value={uninqueKey}>
              {value}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
