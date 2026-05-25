"use client"

import { useState } from "react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

import { Button } from "@/components/ui/button"

import { Badge } from "@/components/ui/badge"

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"

import { ProjectForm } from "@/components/ProjectForm"

import { TaskTable } from "@/components/TaskTable"

import { DatePicker } from "@/components/DatePicker"

import { TeamTable } from "@/components/TeamTable"

export default function DashboardPage() {

  const [projects, setProjects] = useState([

    {
      id: 1,
      title: "E-commerce Platform",
      description: "Plataforma de comercio electrónico",
      status: "En progreso",
      progress: 65,
      team: 5,
    },

    {
      id: 2,
      title: "Mobile App",
      description: "Aplicación móvil",
      status: "En revisión",
      progress: 90,
      team: 3,
    },

    {
      id: 3,
      title: "Dashboard Analytics",
      description: "Panel de análisis",
      status: "Planificado",
      progress: 20,
      team: 4,
    },

  ])
  const addProject = (project: any) => {

  setProjects([

    ...projects,

    {
      id: Date.now(),

      title: project.title,

      description: project.description,

      status: project.status,

      progress: project.progress,

      team: project.team,
    },])
  }

  const tasks = [1, 2, 3, 4, 5, 6, 7, 8]

  const members = [1, 2, 3, 4, 5]

  const deleteProject = (id: number) => {

    setProjects(
      projects.filter(
        (project) => project.id !== id
      )
    )
  }

  const deleteAllProjects = () => {

    setProjects([])
  }

  const completeProject = (id: number) => {

    setProjects(
      projects.map((project) =>

        project.id === id

          ? {
              ...project,
              status: "Completado",
              progress: 100,
            }

          : project
      )
    )
  }

  const viewDetails = (project: any) => {

    alert(`
Proyecto: ${project.title}

Descripción: ${project.description}

Estado: ${project.status}

Progreso: ${project.progress}%

Miembros: ${project.team}
    `)
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="mb-8">

          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Dashboard de Proyectos
          </h1>

          <p className="text-slate-600">
            Gestiona tus proyectos y tareas con shadcn/ui
          </p>

          <div className="pt-4">

            <ProjectForm addProject={addProject} />

          </div>

        </div>

        {/* TABS */}

        <Tabs
          defaultValue="overview"
          className="space-y-4"
        >

          <TabsList className="flex flex-wrap gap-2">

            <TabsTrigger value="overview">
              Resumen
            </TabsTrigger>

            <TabsTrigger value="projects">
              Proyectos
            </TabsTrigger>

            <TabsTrigger value="team">
              Equipo
            </TabsTrigger>

            <TabsTrigger value="settings">
              Configuración
            </TabsTrigger>

            <TabsTrigger value="tasks">
              Tareas
            </TabsTrigger>

          </TabsList>

          {/* OVERVIEW */}

          <TabsContent
            value="overview"
            className="space-y-4"
          >

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

              {/* CARD */}

              <Card>

                <CardHeader className="pb-2">

                  <CardTitle className="text-sm font-medium">
                    Total Proyectos
                  </CardTitle>

                </CardHeader>

                <CardContent>

                  <div className="text-2xl font-bold">
                    {projects.length}
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Proyectos activos
                  </p>

                </CardContent>

              </Card>

              {/* CARD */}

              <Card>

                <CardHeader className="pb-2">

                  <CardTitle className="text-sm font-medium">
                    Tareas
                  </CardTitle>

                </CardHeader>

                <CardContent>

                  <div className="text-2xl font-bold">
                    {tasks.length}
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Tareas registradas
                  </p>

                </CardContent>

              </Card>

              {/* CARD */}

              <Card>

                <CardHeader className="pb-2">

                  <CardTitle className="text-sm font-medium">
                    Horas Trabajadas
                  </CardTitle>

                </CardHeader>

                <CardContent>

                  <div className="text-2xl font-bold">
                    324h
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Productividad semanal
                  </p>

                </CardContent>

              </Card>

              {/* CARD */}

              <Card>

                <CardHeader className="pb-2">

                  <CardTitle className="text-sm font-medium">
                    Miembros
                  </CardTitle>

                </CardHeader>

                <CardContent>

                  <div className="text-2xl font-bold">
                    {members.length}
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Miembros activos
                  </p>

                </CardContent>

              </Card>

            </div>

            {/* ACTIVIDAD */}

            <Card>

              <CardHeader>

                <CardTitle>
                  Actividad Reciente
                </CardTitle>

                <CardDescription>
                  Últimos movimientos del sistema
                </CardDescription>

              </CardHeader>

              <CardContent>

                <div className="space-y-4">

                  {[
                    {
                      user: "María García",
                      action: "completó la tarea",
                      task: "Diseño UI",
                      time: "Hace 5 min",
                    },

                    {
                      user: "Juan Pérez",
                      action: "comentó en",
                      task: "API Backend",
                      time: "Hace 1 hora",
                    },

                    {
                      user: "Ana López",
                      action: "creó",
                      task: "Proyecto Mobile",
                      time: "Hace 2 horas",
                    },

                  ].map((activity, i) => (

                    <div
                      key={i}
                      className="flex items-center gap-4"
                    >

                      <Avatar>

                        <AvatarFallback>
                          {activity.user[0]}
                        </AvatarFallback>

                      </Avatar>

                      <div className="flex-1">

                        <p className="text-sm font-medium">
                          {activity.user}
                        </p>

                        <p className="text-sm text-muted-foreground">

                          {activity.action}

                          {" "}

                          <span className="font-medium">
                            {activity.task}
                          </span>

                        </p>

                      </div>

                      <div className="text-sm text-muted-foreground">
                        {activity.time}
                      </div>

                    </div>
                  ))}

                </div>

              </CardContent>

            </Card>

          </TabsContent>

          {/* PROJECTS */}

          <TabsContent
            value="projects"
            className="space-y-4"
          >

            <div className="flex justify-end">

              <Button
                variant="destructive"
                onClick={deleteAllProjects}
              >
                Eliminar Todos
              </Button>

            </div>

            {
              projects.length === 0 && (

                <Card>

                  <CardContent className="py-10 text-center text-muted-foreground">

                    No hay proyectos registrados

                  </CardContent>

                </Card>
              )
            }

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

              {projects.map((project) => (

                <Card key={project.id}>

                  <CardHeader>

                    <div className="flex items-start justify-between gap-4">

                      <div className="space-y-1">

                        <CardTitle className="text-lg">
                          {project.title}
                        </CardTitle>

                        <CardDescription>
                          {project.description}
                        </CardDescription>

                      </div>

                      <Badge>
                        {project.status}
                      </Badge>

                    </div>

                  </CardHeader>

                  <CardContent>

                    <div className="space-y-4">

                      {/* PROGRESS */}

                      <div>

                        <div className="flex items-center justify-between text-sm mb-2">

                          <span className="text-muted-foreground">
                            Progreso
                          </span>

                          <span className="font-medium">
                            {project.progress}%
                          </span>

                        </div>

                        <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">

                          <div
                            className="h-full bg-primary transition-all"
                            style={{
                              width: `${project.progress}%`,
                            }}
                          />

                        </div>

                      </div>

                      {/* INFO */}

                      <div className="text-sm text-muted-foreground">

                        {project.team} miembros

                      </div>

                      {/* BUTTONS */}

                      <div className="flex flex-wrap gap-2">

                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            viewDetails(project)
                          }
                        >
                          Ver detalles
                        </Button>

                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() =>
                            completeProject(project.id)
                          }
                        >
                          Culminar
                        </Button>

                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() =>
                            deleteProject(project.id)
                          }
                        >
                          Eliminar
                        </Button>

                      </div>

                    </div>

                  </CardContent>

                </Card>
              ))}

            </div>

          </TabsContent>

          {/* TEAM */}

          <TabsContent value="team">

            <Card>

              <CardHeader>

                <CardTitle>
                  Miembros del Equipo
                </CardTitle>

                <CardDescription>
                  Gestión de miembros
                </CardDescription>

              </CardHeader>

              <CardContent>

                <TeamTable />

              </CardContent>

            </Card>

          </TabsContent>

          {/* SETTINGS */}

          <TabsContent value="settings">

            <Card>

              <CardHeader>

                <CardTitle>
                  Configuración
                </CardTitle>

                <CardDescription>
                  Ajustes generales
                </CardDescription>

              </CardHeader>

              <CardContent>

                <div className="space-y-6">

                  <div className="space-y-2">

                    <label className="text-sm font-medium">
                      Empresa
                    </label>

                    <input
                      className="w-full border rounded-md p-2"
                      placeholder="Mi Empresa"
                    />

                  </div>

                  <div className="space-y-2">

                    <label className="text-sm font-medium">
                      Zona Horaria
                    </label>

                    <input
                      className="w-full border rounded-md p-2"
                      placeholder="UTC -5"
                    />

                  </div>

                  <div className="space-y-2">

                    <label className="text-sm font-medium">
                      Fecha
                    </label>

                    <DatePicker />

                  </div>

                </div>

              </CardContent>

            </Card>

          </TabsContent>

          {/* TASKS */}

          <TabsContent value="tasks">

            <Card>

              <CardHeader>

                <CardTitle>
                  Gestión de Tareas
                </CardTitle>

                <CardDescription>
                  CRUD completo de tareas
                </CardDescription>

              </CardHeader>

              <CardContent>

                <TaskTable />

              </CardContent>

            </Card>

          </TabsContent>

        </Tabs>

      </div>

    </div>
  )
}