"use client";

import { CalendarIcon } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

function formatDate(date) {
  if (!date) {
    return "";
  }

  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function DatePicker({ ...props }) {
  const [open, setOpen] = React.useState(false);
  const [month, setMonth] = React.useState();
  const [date, setDate] = React.useState(
    props.value instanceof Date
      ? props.value
      : props.value?.toDate && props.value.toDate()
  );

  React.useEffect(() => {
    props.onChange && props.onChange(date);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date]);

  return (
    <div className="flex flex-col py-3 gap-3">
      <div className="relative flex gap-2 w-full">
        <Label htmlFor="date" className="px-1">
          Schedule Date
        </Label>

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button id="date" variant="outline">
              <CalendarIcon className="size-3.5" />
              <span>{date ? formatDate(date) : "Select date"}</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto overflow-hidden p-0" align="end">
            <Calendar
              mode="single"
              captionLayout="dropdown"
              month={month}
              onMonthChange={setMonth}
              onSelect={(date) => {
                setDate(date);
                setOpen(false);
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
