import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, ListTodo, Target } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ListTodo className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-semibold">TaskFlow</h1>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/sign-up">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
              Organize Your Work, <span className="text-primary">Simplify Your Life</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty">
              A powerful task manager built with Next.js and Supabase. Track your tasks, set priorities, and stay
              organized with a clean, intuitive interface.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/auth/sign-up">Get Started Free</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/auth/login">Sign In</Link>
            </Button>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 pt-16">
            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Task Management</h3>
              <p className="text-sm text-muted-foreground text-center">
                Create, update, and organize tasks with ease. Track progress from start to finish.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Priority Levels</h3>
              <p className="text-sm text-muted-foreground text-center">
                Set priorities to focus on what matters most. Never miss important deadlines.
              </p>
            </div>

            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <ListTodo className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold">Status Tracking</h3>
              <p className="text-sm text-muted-foreground text-center">
                Move tasks through stages: Todo, In Progress, and Completed.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
