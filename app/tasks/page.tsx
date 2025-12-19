import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import TaskList from "@/components/task-list"
import TaskHeader from "@/components/task-header"

export default async function TasksPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  return (
    <div className="min-h-screen bg-muted/20">
      <TaskHeader userEmail={data.user.email || ""} />
      <main className="container mx-auto px-4 py-8">
        <TaskList userId={data.user.id} />
      </main>
    </div>
  )
}
