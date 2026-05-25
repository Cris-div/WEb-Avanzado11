"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Input } from "@/components/ui/input"

import { Label } from "@/components/ui/label"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Spinner } from "@/components/ui/spinner"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

interface ProjectFormProps {

  addProject: (project: {

    title: string
    description: string
    status: string
    progress: number
    team: number
    priority: string
    category: string

  }) => void
}

export function ProjectForm({
  addProject,
}: ProjectFormProps) {

  const [open, setOpen] = useState(false)

  const [loading, setLoading] = useState(false)

  const [error, setError] = useState("")

  const [formData, setFormData] = useState({

    name: "",
    description: "",
    category: "",
    priority: "",
    members: "",

  })

  const handleSubmit = (e: React.FormEvent) => {

    e.preventDefault()

    if (
      !formData.name ||
      !formData.category ||
      !formData.priority
    ) {

      setError(
        "Completa todos los campos obligatorios"
      )

      return
    }

    setError("")

    setLoading(true)

    setTimeout(() => {

      addProject({

        title: formData.name,

        description:
          formData.description ||

          "Sin descripción",

        status: "En progreso",

        progress: 0,

        team:
          Number(formData.members) || 1,

        priority: formData.priority,

        category: formData.category,

      })

      setLoading(false)

      setFormData({

        name: "",
        description: "",
        category: "",
        priority: "",
        members: "",

      })

      setOpen(false)

    }, 1500)
  }

  return (

    <Dialog
      open={open}
      onOpenChange={setOpen}
    >

      <DialogTrigger asChild>

        <Button>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2 h-4 w-4"
          >

            <path d="M5 12h14" />

            <path d="M12 5v14" />

          </svg>

          Nuevo Proyecto

        </Button>

      </DialogTrigger>

      <DialogContent className="sm:max-w-[525px]">

        <form onSubmit={handleSubmit}>

          <DialogHeader>

            <DialogTitle>
              Crear Nuevo Proyecto
            </DialogTitle>

            <DialogDescription>
              Completa la información del proyecto
            </DialogDescription>

          </DialogHeader>

          {
            error && (

              <Alert
                variant="destructive"
                className="mt-4"
              >

                <AlertTitle>
                  Error
                </AlertTitle>

                <AlertDescription>
                  {error}
                </AlertDescription>

              </Alert>
            )
          }

          <div className="grid gap-4 py-4">

            <div className="grid gap-2">

              <Label htmlFor="name">

                Nombre del Proyecto

                <span className="text-red-500">
                  {" "}*
                </span>

              </Label>

              <Input
                id="name"
                placeholder="Mi Proyecto"
                value={formData.name}
                onChange={(e) =>

                  setFormData({

                    ...formData,

                    name: e.target.value,

                  })
                }
              />

            </div>

            <div className="grid gap-2">

              <Label htmlFor="description">
                Descripción
              </Label>

              <Input
                id="description"
                placeholder="Descripción..."
                value={formData.description}
                onChange={(e) =>

                  setFormData({

                    ...formData,

                    description:
                      e.target.value,

                  })
                }
              />

            </div>

            <div className="grid gap-2">

              <Label>
                Categoría
              </Label>

              <Select
                value={formData.category}
                onValueChange={(value) =>

                  setFormData({

                    ...formData,

                    category: value,

                  })
                }
              >

                <SelectTrigger>

                  <SelectValue
                    placeholder="Selecciona categoría"
                  />

                </SelectTrigger>

                <SelectContent>

                  <SelectItem value="web">
                    Desarrollo Web
                  </SelectItem>

                  <SelectItem value="mobile">
                    Desarrollo Mobile
                  </SelectItem>

                  <SelectItem value="design">
                    Diseño
                  </SelectItem>

                  <SelectItem value="marketing">
                    Marketing
                  </SelectItem>

                </SelectContent>

              </Select>

            </div>

            <div className="grid gap-2">

              <Label>
                Prioridad
              </Label>

              <Select
                value={formData.priority}
                onValueChange={(value) =>

                  setFormData({

                    ...formData,

                    priority: value,

                  })
                }
              >

                <SelectTrigger>

                  <SelectValue
                    placeholder="Selecciona prioridad"
                  />

                </SelectTrigger>

                <SelectContent>

                  <SelectItem value="Baja">
                    Baja
                  </SelectItem>

                  <SelectItem value="Media">
                    Media
                  </SelectItem>

                  <SelectItem value="Alta">
                    Alta
                  </SelectItem>

                  <SelectItem value="Urgente">
                    Urgente
                  </SelectItem>

                </SelectContent>

              </Select>

            </div>

            <div className="grid gap-2">

              <Label htmlFor="members">
                Miembros
              </Label>

              <Input
                id="members"
                type="number"
                placeholder="5"
                value={formData.members}
                onChange={(e) =>

                  setFormData({

                    ...formData,

                    members:
                      e.target.value,

                  })
                }
              />

            </div>

          </div>

          <DialogFooter>

            <Button
              type="button"
              variant="outline"
              onClick={() =>
                setOpen(false)
              }
            >
              Cancelar
            </Button>

            <Button
              type="submit"
              disabled={loading}
            >

              {
                loading ? (

                  <Spinner className="size-4" />

                ) : (

                  "Crear Proyecto"
                )
              }

            </Button>

          </DialogFooter>

        </form>

      </DialogContent>

    </Dialog>
  )
}