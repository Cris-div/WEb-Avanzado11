"use client"

import { useState } from "react"

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Checkbox } from "@/components/ui/checkbox"

import { Badge } from "@/components/ui/badge"

import { Button } from "@/components/ui/button"

import {
  Dialog,
  DialogContent,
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

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

const initialTasks = [
  {
    id: 1,
    description: "Implementar autenticación",
    projectId: "E-commerce Platform",
    status: "En progreso",
    priority: "Alta",
    userId: "María García",
    dateline: "2025-11-15",
  },

  {
    id: 2,
    description: "Diseñar pantalla de perfil",
    projectId: "Mobile App",
    status: "Pendiente",
    priority: "Media",
    userId: "Ana López",
    dateline: "2025-11-20",
  },

  {
    id: 3,
    description: "Configurar CI/CD",
    projectId: "API Gateway",
    status: "Completado",
    priority: "Alta",
    userId: "Carlos Ruiz",
    dateline: "2025-11-10",
  },
]

const statusVariant = (status: string) => {
  switch (status) {
    case "Completado":
      return "default"

    case "En progreso":
      return "secondary"

    case "Pendiente":
      return "outline"

    default:
      return "outline"
  }
}

const priorityVariant = (priority: string) => {
  switch (priority) {
    case "Urgente":
      return "destructive"

    case "Alta":
      return "default"

    case "Media":
      return "secondary"

    case "Baja":
      return "outline"

    default:
      return "outline"
  }
}

export function TaskTable() {
  const [tasks, setTasks] = useState(initialTasks)

  const [open, setOpen] = useState(false)

  const [editingTaskId, setEditingTaskId] = useState<number | null>(null)

  const [formData, setFormData] = useState({
    description: "",
    projectId: "",
    status: "",
    priority: "",
    userId: "",
    dateline: "",
  })

  const resetForm = () => {
    setFormData({
      description: "",
      projectId: "",
      status: "",
      priority: "",
      userId: "",
      dateline: "",
    })

    setEditingTaskId(null)
  }

  const openCreateModal = () => {
    resetForm()
    setOpen(true)
  }

  const openEditModal = (task: any) => {
    setEditingTaskId(task.id)

    setFormData({
      description: task.description,
      projectId: task.projectId,
      status: task.status,
      priority: task.priority,
      userId: task.userId,
      dateline: task.dateline,
    })

    setOpen(true)
  }

  const saveTask = () => {
    if (
      !formData.description ||
      !formData.projectId ||
      !formData.status ||
      !formData.priority ||
      !formData.userId ||
      !formData.dateline
    ) {
      alert("Completa todos los campos")
      return
    }

    if (editingTaskId) {
      setTasks(
        tasks.map((task) =>
          task.id === editingTaskId
            ? {
                ...task,
                ...formData,
              }
            : task
        )
      )
    } else {
      const newTask = {
        id: Date.now(),
        ...formData,
      }

      setTasks([...tasks, newTask])
    }

    setOpen(false)
    resetForm()
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const deleteAllTasks = () => {
    const confirmDelete = confirm(
      "¿Eliminar todas las tareas?"
    )

    if (confirmDelete) {
      setTasks([])
    }
  }

  return (
    <div className="rounded-md border p-4">

      {/* TOP BUTTONS */}

      <div className="flex justify-between mb-4">

        <Button
          variant="destructive"
          onClick={deleteAllTasks}
        >
          Eliminar Todo
        </Button>

        <Dialog open={open} onOpenChange={setOpen}>

          <DialogTrigger asChild>

            <Button onClick={openCreateModal}>
              Nueva Tarea
            </Button>

          </DialogTrigger>

          <DialogContent>

            <DialogHeader>

              <DialogTitle>
                {
                  editingTaskId
                    ? "Editar Tarea"
                    : "Nueva Tarea"
                }
              </DialogTitle>

            </DialogHeader>

            <div className="space-y-4">

              <div>

                <Label>
                  Descripción
                </Label>

                <Input
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value,
                    })
                  }
                />

              </div>

              <div>

                <Label>
                  Proyecto
                </Label>

                <Input
                  value={formData.projectId}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      projectId: e.target.value,
                    })
                  }
                />

              </div>

              <div>

                <Label>
                  Usuario
                </Label>

                <Input
                  value={formData.userId}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      userId: e.target.value,
                    })
                  }
                />

              </div>

              <div>

                <Label>
                  Fecha límite
                </Label>

                <Input
                  type="date"
                  value={formData.dateline}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      dateline: e.target.value,
                    })
                  }
                />

              </div>

              <div>

                <Label>
                  Estado
                </Label>

                <Select
                  value={formData.status}
                  onValueChange={(value) =>
                    setFormData({
                      ...formData,
                      status: value,
                    })
                  }
                >

                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar estado" />
                  </SelectTrigger>

                  <SelectContent>

                    <SelectItem value="Pendiente">
                      Pendiente
                    </SelectItem>

                    <SelectItem value="En progreso">
                      En progreso
                    </SelectItem>

                    <SelectItem value="Completado">
                      Completado
                    </SelectItem>

                  </SelectContent>

                </Select>

              </div>

              <div>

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
                    <SelectValue placeholder="Seleccionar prioridad" />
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

            </div>

            <DialogFooter>

              <Button
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancelar
              </Button>

              <Button onClick={saveTask}>
                {
                  editingTaskId
                    ? "Guardar Cambios"
                    : "Crear Tarea"
                }
              </Button>

            </DialogFooter>

          </DialogContent>

        </Dialog>

      </div>

      {/* TABLE */}

      <Table>

        <TableCaption>
          Lista de tareas
        </TableCaption>

        <TableHeader>

          <TableRow>

            <TableHead className="w-[50px]">
              <Checkbox />
            </TableHead>

            <TableHead>
              Descripción
            </TableHead>

            <TableHead>
              Proyecto
            </TableHead>

            <TableHead>
              Estado
            </TableHead>

            <TableHead>
              Prioridad
            </TableHead>

            <TableHead>
              Usuario
            </TableHead>

            <TableHead>
              Fecha límite
            </TableHead>

            <TableHead className="text-right">
              Acciones
            </TableHead>

          </TableRow>

        </TableHeader>

        <TableBody>

          {tasks.map((task) => (

            <TableRow key={task.id}>

              <TableCell>
                <Checkbox />
              </TableCell>

              <TableCell className="font-medium">
                {task.description}
              </TableCell>

              <TableCell>
                {task.projectId}
              </TableCell>

              <TableCell>

                <Badge
                  variant={statusVariant(task.status)}
                >
                  {task.status}
                </Badge>

              </TableCell>

              <TableCell>

                <Badge
                  variant={priorityVariant(task.priority)}
                >
                  {task.priority}
                </Badge>

              </TableCell>

              <TableCell>
                {task.userId}
              </TableCell>

              <TableCell>
                {task.dateline}
              </TableCell>

              <TableCell className="text-right">

                <div className="flex justify-end gap-2">

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      openEditModal(task)
                    }
                  >
                    Editar
                  </Button>

                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() =>
                      deleteTask(task.id)
                    }
                  >
                    Eliminar
                  </Button>

                </div>

              </TableCell>

            </TableRow>
          ))}

        </TableBody>

      </Table>

      {/* PAGINATION */}

      <Pagination className="mt-6">

        <PaginationContent>

          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>

          <PaginationItem>
            <PaginationLink href="#">
              1
            </PaginationLink>
          </PaginationItem>

          <PaginationItem>
            <PaginationLink href="#">
              2
            </PaginationLink>
          </PaginationItem>

          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>

        </PaginationContent>

      </Pagination>

    </div>
  )
}