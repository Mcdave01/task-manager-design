"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreVertical, Trash2, Edit, Calendar } from "lucide-react"
import type { Task } from "@/lib/types"
import { createClient } from "@/lib/supabase/client"
import TaskDialog from "@/components/task-dialog"
import { format } from "date-fns"

const statusColors = {
  todo: "bg-slate-100 text-slate-700 hover:bg-slate-100",
  in_progress: "bg-blue-100 text-blue-700 hover:bg-blue-100",
  completed: "bg-green-100 text-green-700 hover:bg-green-100",
}

const statusLabels = {
  todo: "To Do",
  in_progress: "In Progress",
  completed: "Completed",
}

const priorityColors = {
  low: "bg-gray-100 text-gray-700 hover:bg-gray-100",
  medium: "bg-yellow-100 text-yellow-700 hover:bg-yellow-100",
  high: "bg-red-100 text-red-700 hover:bg-red-100",
}

const priorityLabels = {
  low: "Low",
  medium: "Medium",
  high: "High",
}

export default function TaskCard({
  task,
  onUpdate,
}: {
  task: Task
  onUpdate: () => void
}) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const supabase = createClient()

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this task?")) return

    setIsDeleting(true)
    const { error } = await supabase.from("tasks").delete().eq("id", task.id)

    if (error) {
      console.error("[v0] Error deleting task:", error)
      alert("Failed to delete task")
    } else {
      onUpdate()
    }
    setIsDeleting(false)
  }

  const handleStatusChange = async (newStatus: Task["status"]) => {
    const { error } = await supabase
      .from("tasks")
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq("id", task.id)

    if (error) {
      console.error("[v0] Error updating task status:", error)
      alert("Failed to update task status")
    } else {
      onUpdate()
    }
  }

  return (
    <>
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold leading-tight line-clamp-2">{task.title}</h3>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setIsEditDialogOpen(true)}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleDelete} disabled={isDeleting} className="text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent className="pb-3">
          {task.description && <p className="text-sm text-muted-foreground line-clamp-3 mb-3">{task.description}</p>}
          <div className="flex flex-wrap gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Badge className={`cursor-pointer ${statusColors[task.status]}`} variant="secondary">
                  {statusLabels[task.status]}
                </Badge>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => handleStatusChange("todo")}>To Do</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleStatusChange("in_progress")}>In Progress</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleStatusChange("completed")}>Completed</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Badge className={priorityColors[task.priority]} variant="secondary">
              {priorityLabels[task.priority]}
            </Badge>
          </div>
        </CardContent>
        {task.due_date && (
          <CardFooter className="pt-3 border-t">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Due: {format(new Date(task.due_date), "MMM d, yyyy")}</span>
            </div>
          </CardFooter>
        )}
      </Card>

      <TaskDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        userId={task.user_id}
        task={task}
        onSuccess={onUpdate}
      />
    </>
  )
}
