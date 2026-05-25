"use client"

import * as React from "react"

import { Calendar } from "@/components/ui/calendar"

import { Button } from "@/components/ui/button"

export function DatePicker() {

  const [date, setDate] = React.useState<Date | undefined>(
    new Date()
  )

  const clearDate = () => {

    setDate(undefined)
  }

  const setToday = () => {

    setDate(new Date())
  }

  return (

    <div className="space-y-4">

      {/* CALENDAR */}

      <div className="rounded-md border p-4 w-fit bg-background">

        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
        />

      </div>

      {/* ACTIONS */}

      <div className="flex gap-2">

        <Button
          size="sm"
          variant="secondary"
          onClick={setToday}
        >
          Hoy
        </Button>

        <Button
          size="sm"
          variant="destructive"
          onClick={clearDate}
        >
          Limpiar
        </Button>

      </div>

      {/* INFO */}

      <div className="rounded-md border p-3 bg-muted/40">

        <p className="text-sm text-muted-foreground">

          Fecha seleccionada:

          {" "}

          <span className="font-medium text-foreground">

            {
              date
                ? date.toLocaleDateString()
                : "Ninguna"
            }

          </span>

        </p>

      </div>

    </div>
  )
}