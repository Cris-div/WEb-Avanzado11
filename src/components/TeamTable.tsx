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

import { Badge } from "@/components/ui/badge"

import { Button } from "@/components/ui/button"

import { Input } from "@/components/ui/input"

import { Checkbox } from "@/components/ui/checkbox"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const initialMembers = [
  {
    userId: 1,
    role: "Frontend",
    name: "María García",
    email: "maria@example.com",
    position: "Frontend Developer",
    birthdate: "1999-05-10",
    phone: "999111222",
    projectId: "E-commerce",
    isActive: true,
  },

  {
    userId: 2,
    role: "Backend",
    name: "Juan Pérez",
    email: "juan@example.com",
    position: "Backend Developer",
    birthdate: "1998-08-15",
    phone: "988777666",
    projectId: "API Gateway",
    isActive: true,
  },
]

export function TeamTable() {

  const [members, setMembers] = useState(initialMembers)

  const [open, setOpen] = useState(false)

  const [editingId, setEditingId] = useState<number | null>(null)

  const [newMember, setNewMember] = useState({
    userId: "",
    role: "",
    name: "",
    email: "",
    position: "",
    birthdate: "",
    phone: "",
    projectId: "",
    isActive: true,
  })

  const resetForm = () => {

    setNewMember({
      userId: "",
      role: "",
      name: "",
      email: "",
      position: "",
      birthdate: "",
      phone: "",
      projectId: "",
      isActive: true,
    })

    setEditingId(null)
  }

  const saveMember = () => {

    if (
      !newMember.name ||
      !newMember.email ||
      !newMember.role
    ) {
      alert("Completa todos los campos obligatorios")
      return
    }

    if (editingId !== null) {

      setMembers(
        members.map((member) =>
          member.userId === editingId
            ? {
                ...member,
                ...newMember,
                userId: Number(newMember.userId),
              }
            : member
        )
      )

      alert("Miembro actualizado")

    } else {

      setMembers([
        ...members,
        {
          ...newMember,
          userId: Number(newMember.userId),
        },
      ])

      alert("Miembro agregado")
    }

    resetForm()

    setOpen(false)
  }

  const deleteMember = (userId: number) => {

    const confirmDelete = confirm(
      "¿Eliminar este miembro?"
    )

    if (!confirmDelete) return

    setMembers(
      members.filter(
        (member) => member.userId !== userId
      )
    )
  }

  const editMember = (member: any) => {

    setEditingId(member.userId)

    setNewMember({
      userId: String(member.userId),
      role: member.role,
      name: member.name,
      email: member.email,
      position: member.position,
      birthdate: member.birthdate,
      phone: member.phone,
      projectId: member.projectId,
      isActive: member.isActive,
    })

    setOpen(true)
  }

  const deleteAllMembers = () => {

    const confirmDelete = confirm(
      "¿Eliminar todos los miembros?"
    )

    if (!confirmDelete) return

    setMembers([])
  }

  const toggleStatus = (userId: number) => {

    setMembers(
      members.map((member) =>
        member.userId === userId
          ? {
              ...member,
              isActive: !member.isActive,
            }
          : member
      )
    )
  }

  return (

    <div className="space-y-6">

      {/* BUTTONS */}

      <div className="flex gap-3">

        <Dialog open={open} onOpenChange={setOpen}>

          <DialogTrigger asChild>

            <Button
              onClick={() => {
                resetForm()
              }}
            >
              Nuevo Miembro
            </Button>

          </DialogTrigger>

          <DialogContent className="max-w-2xl">

            <DialogHeader>

              <DialogTitle>

                {
                  editingId !== null
                    ? "Editar Miembro"
                    : "Agregar Miembro"
                }

              </DialogTitle>

            </DialogHeader>

            <div className="grid grid-cols-2 gap-4">

              <Input
                placeholder="User ID"
                value={newMember.userId}
                onChange={(e) =>
                  setNewMember({
                    ...newMember,
                    userId: e.target.value,
                  })
                }
              />

              <Input
                placeholder="Rol"
                value={newMember.role}
                onChange={(e) =>
                  setNewMember({
                    ...newMember,
                    role: e.target.value,
                  })
                }
              />

              <Input
                placeholder="Nombre"
                value={newMember.name}
                onChange={(e) =>
                  setNewMember({
                    ...newMember,
                    name: e.target.value,
                  })
                }
              />

              <Input
                placeholder="Email"
                value={newMember.email}
                onChange={(e) =>
                  setNewMember({
                    ...newMember,
                    email: e.target.value,
                  })
                }
              />

              <Input
                placeholder="Posición"
                value={newMember.position}
                onChange={(e) =>
                  setNewMember({
                    ...newMember,
                    position: e.target.value,
                  })
                }
              />

              <Input
                type="date"
                value={newMember.birthdate}
                onChange={(e) =>
                  setNewMember({
                    ...newMember,
                    birthdate: e.target.value,
                  })
                }
              />

              <Input
                placeholder="Teléfono"
                value={newMember.phone}
                onChange={(e) =>
                  setNewMember({
                    ...newMember,
                    phone: e.target.value,
                  })
                }
              />

              <Input
                placeholder="Proyecto"
                value={newMember.projectId}
                onChange={(e) =>
                  setNewMember({
                    ...newMember,
                    projectId: e.target.value,
                  })
                }
              />

            </div>

            <div className="flex items-center gap-2 mt-4">

              <Checkbox
                checked={newMember.isActive}
                onCheckedChange={(checked) =>
                  setNewMember({
                    ...newMember,
                    isActive: checked === true,
                  })
                }
              />

              <span>
                Activo
              </span>

            </div>

            <Button
              className="mt-4 w-full"
              onClick={saveMember}
            >

              {
                editingId !== null
                  ? "Actualizar Miembro"
                  : "Guardar Miembro"
              }

            </Button>

          </DialogContent>

        </Dialog>

        <Button
          variant="destructive"
          onClick={deleteAllMembers}
        >
          Eliminar Todos
        </Button>

      </div>

      {/* TABLE */}

      <div className="rounded-md border">

        <Table>

          <TableCaption>
            Lista de miembros del equipo
          </TableCaption>

          <TableHeader>

            <TableRow>

              <TableHead>
                ID
              </TableHead>

              <TableHead>
                Nombre
              </TableHead>

              <TableHead>
                Rol
              </TableHead>

              <TableHead>
                Email
              </TableHead>

              <TableHead>
                Posición
              </TableHead>

              <TableHead>
                Proyecto
              </TableHead>

              <TableHead>
                Estado
              </TableHead>

              <TableHead className="text-right">
                Acciones
              </TableHead>

            </TableRow>

          </TableHeader>

          <TableBody>

            {members.map((member) => (

              <TableRow key={member.userId}>

                <TableCell>
                  {member.userId}
                </TableCell>

                <TableCell className="font-medium">
                  {member.name}
                </TableCell>

                <TableCell>
                  {member.role}
                </TableCell>

                <TableCell>
                  {member.email}
                </TableCell>

                <TableCell>
                  {member.position}
                </TableCell>

                <TableCell>
                  {member.projectId}
                </TableCell>

                <TableCell>

                  <Badge
                    variant={
                      member.isActive
                        ? "default"
                        : "secondary"
                    }
                  >

                    {
                      member.isActive
                        ? "Activo"
                        : "Inactivo"
                    }

                  </Badge>

                </TableCell>

                <TableCell className="text-right">

                  <div className="flex justify-end gap-2">

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        editMember(member)
                      }
                    >
                      Editar
                    </Button>

                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() =>
                        toggleStatus(member.userId)
                      }
                    >

                      {
                        member.isActive
                          ? "Desactivar"
                          : "Activar"
                      }

                    </Button>

                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() =>
                        deleteMember(member.userId)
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

      </div>

    </div>
  )
}