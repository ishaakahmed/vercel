import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Award,
  Bell,
  BookOpenCheck,
  BrainCircuit,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Clock3,
  FileText,
  Flame,
  GraduationCap,
  LayoutDashboard,
  LibraryBig,
  ListChecks,
  Menu,
  NotebookPen,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  Target,
  TrendingUp,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Study Overview | CampusMind" },
      {
        name: "description",
        content: "See your study rhythm, course progress, and what to focus on next in CampusMind.",
      },
      { property: "og:title", content: "Study Overview | CampusMind" },
      {
        property: "og:description",
        content: "See your study rhythm, course progress, and what to focus on next in CampusMind.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const navigation = [
  {
    label: "STUDY SPACE",
    items: [
      { label: "Overview", icon: LayoutDashboard },
      { label: "Study assistant", icon: BrainCircuit },
      { label: "Library", icon: LibraryBig },
    ],
  },
  {
    label: "LEARNING TOOLS",
    items: [
      { label: "Notes", icon: NotebookPen },
      { label: "Quizzes", icon: ListChecks },
      { label: "Flashcards", icon: FileText },
      { label: "Revision planner", icon: CalendarDays },
      { label: "Analytics", icon: Activity },
    ],
  },
];

const weeklyStudy = [
  { day: "M", hours: "0.9h", bar: "h-14" },
  { day: "T", hours: "1.4h", bar: "h-24" },
  { day: "W", hours: "0.7h", bar: "h-11" },
  { day: "T", hours: "1.8h", bar: "h-32" },
  { day: "F", hours: "1.1h", bar: "h-20" },
  { day: "S", hours: "1.5h", bar: "h-28" },
  { day: "S", hours: "0.8h", bar: "h-12" },
];

const courses = [
  { name: "Data Structures", detail: "Unit 3 · Trees & graphs", progress: 72, color: "bg-chart-1" },
  { name: "Engineering Math", detail: "Unit 2 · Integral calculus", progress: 58, color: "bg-chart-2" },
  { name: "Computer Networks", detail: "Unit 4 · Transport layer", progress: 41, color: "bg-chart-3" },
];

const initialTasks = [
  {
    id: "trees",
    title: "Review binary tree traversals",
    course: "Data Structures",
    duration: "35 min",
    icon: BrainCircuit,
  },
  {
    id: "calculus",
    title: "Practice integration by parts",
    course: "Engineering Math",
    duration: "25 min",
    icon: NotebookPen,
  },
  {
    id: "networks",
    title: "Recap TCP congestion control",
    course: "Computer Networks",
    duration: "20 min",
    icon: FileText,
  },
];

function Dashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const dateLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());

  const completedCount = completedTasks.length;

  function toggleTask(taskId: string) {
    setCompletedTasks((current) =>
      current.includes(taskId) ? current.filter((id) => id !== taskId) : [...current, taskId],
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground lg:flex">
      {mobileMenuOpen && (
        <Button
          variant="ghost"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-30 h-full w-full rounded-none bg-background/70 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-screen flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-300 lg:sticky lg:top-0 lg:translate-x-0 ${sidebarCollapsed ? "w-[76px]" : "w-[252px]"} ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className={`flex h-[76px] shrink-0 items-center border-b border-sidebar-border ${sidebarCollapsed ? "justify-center px-3" : "justify-between px-5"}`}>
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              <BookOpenCheck className="size-5" strokeWidth={2.2} />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <p className="font-display text-[17px] font-extrabold leading-tight">CampusMind</p>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  Study workspace
                </p>
              </div>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label={sidebarCollapsed ? "Expand navigation" : "Collapse navigation"}
            aria-expanded={!sidebarCollapsed}
            onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
            className={`hidden text-muted-foreground hover:text-foreground lg:inline-flex ${sidebarCollapsed ? "absolute -right-3 top-6 z-10 size-7 border border-border bg-card shadow-sm" : "size-8"}`}
          >
            {sidebarCollapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close navigation"
            onClick={() => setMobileMenuOpen(false)}
            className="size-8 text-muted-foreground lg:hidden"
          >
            <X />
          </Button>
        </div>

        <nav className="min-h-0 flex-1 overflow-y-auto px-3 py-6" aria-label="Main navigation">
          {navigation.map((group) => (
            <div className="mb-7" key={group.label}>
              {!sidebarCollapsed && (
                <p className="mb-2 px-3 text-[10px] font-bold tracking-[0.13em] text-muted-foreground">
                  {group.label}
                </p>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = item.label === "Overview";
                  return (
                    <Button
                      key={item.label}
                      variant={active ? "secondary" : "ghost"}
                      disabled={!active}
                      title={sidebarCollapsed ? item.label : undefined}
                      aria-current={active ? "page" : undefined}
                      className={`h-10 w-full justify-start gap-3 px-3 text-[13px] ${sidebarCollapsed ? "justify-center px-0" : ""} ${active ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm" : "text-sidebar-foreground/70"}`}
                    >
                      <Icon className="size-[17px] shrink-0" />
                      {!sidebarCollapsed && <span>{item.label}</span>}
                      {active && !sidebarCollapsed && <span className="ml-auto size-1.5 rounded-full bg-primary" />}
                    </Button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className={`mx-3 mb-4 border-t border-sidebar-border pt-4 ${sidebarCollapsed ? "px-0" : "px-1"}`}>
          <div className={`flex items-center gap-3 rounded-lg bg-sidebar-accent/70 px-3 py-3 ${sidebarCollapsed ? "justify-center px-1" : ""}`}>
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-warning/15 text-warning">
              <Flame className="size-[18px]" />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold">Study streak</p>
                  <p className="text-xs font-bold text-warning">6 days</p>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">A little progress adds up.</p>
              </div>
            )}
          </div>
        </div>

        <div className={`flex h-[68px] shrink-0 items-center gap-3 border-t border-sidebar-border px-4 ${sidebarCollapsed ? "justify-center px-2" : ""}`}>
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-sidebar-border bg-sidebar-accent text-xs font-bold text-sidebar-foreground">
            ST
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">Student workspace</p>
              <p className="truncate text-[11px] text-muted-foreground">CampusMind account</p>
            </div>
          )}
          {!sidebarCollapsed && <ChevronDown className="size-4 text-muted-foreground" />}
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="flex h-[76px] items-center justify-between border-b border-border/80 px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open navigation"
              onClick={() => setMobileMenuOpen(true)}
              className="size-9 lg:hidden"
            >
              <Menu />
            </Button>
            <div>
              <p className="text-xs font-medium text-muted-foreground">{dateLabel}</p>
              <p className="mt-0.5 text-[13px] font-semibold">Your study space</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 sm:flex">
              <span className="size-1.5 rounded-full bg-positive" />
              <span className="text-[11px] font-medium text-muted-foreground">All caught up</span>
            </div>
            <Button variant="ghost" size="icon" aria-label="Notifications" className="relative size-9 text-muted-foreground">
              <Bell />
              <span className="absolute right-2 top-2 size-1.5 rounded-full bg-primary" />
            </Button>
            <div className="hidden h-8 w-px bg-border sm:block" />
            <Button variant="outline" size="sm" className="hidden h-9 gap-2 sm:inline-flex">
              <GraduationCap className="size-4" />
              Semester 4
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </Button>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] px-5 pb-10 pt-8 sm:px-8 lg:px-10 lg:pt-10">
          <section className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">STUDY OVERVIEW</p>
              <h1 className="font-display text-[28px] font-bold leading-tight tracking-normal sm:text-[32px]">
                Welcome back.
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                A clear view of your week, the work you’ve done, and what’s next.
              </p>
            </div>
            <Button className="h-10 w-full gap-2.5 px-4 md:w-auto">
              <Play className="size-4 fill-current" />
              Start a study session
              <ArrowRight className="ml-1 size-4" />
            </Button>
          </section>

          <section className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Study summary">
            <MetricCard
              label="Study time"
              value="5.2 hrs"
              note="This week"
              change="+18%"
              icon={Clock3}
              accent="text-chart-1"
              iconBackground="bg-chart-1/10"
            />
            <MetricCard
              label="Learning streak"
              value="6 days"
              note="Personal best: 9"
              change="On track"
              icon={Flame}
              accent="text-warning"
              iconBackground="bg-warning/10"
            />
            <MetricCard
              label="Quiz average"
              value="84%"
              note="Across 8 quizzes"
              change="+6 pts"
              icon={Target}
              accent="text-chart-2"
              iconBackground="bg-chart-2/10"
            />
            <MetricCard
              label="Tasks completed"
              value={`${completedCount + 4} / 7`}
              note="Today’s plan"
              change={`${completedCount} done now`}
              icon={CircleCheck}
              accent="text-positive"
              iconBackground="bg-positive/10"
            />
          </section>

          <section className="mb-6 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(310px,0.9fr)]">
            <article className="rounded-lg border border-border bg-card p-5 sm:p-6">
              <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-base font-bold">Study rhythm</h2>
                    <span className="rounded-full border border-border bg-secondary px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                      LAST 7 DAYS
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">Your focused learning time</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-2xl font-bold">5.2<span className="ml-1 text-sm font-semibold text-muted-foreground">hrs</span></p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-positive">
                    <TrendingUp className="size-3.5" /> 18% vs last week
                  </p>
                </div>
              </div>
              <div className="study-grid-line relative grid h-[190px] grid-cols-7 items-end gap-2 rounded-md px-2 pb-1 sm:gap-4 sm:px-4">
                <div className="pointer-events-none absolute inset-x-0 top-0 flex h-full flex-col justify-between text-[10px] text-muted-foreground/70">
                  <div className="flex items-center"><span className="w-8">2h</span><span className="h-px flex-1 bg-border/60" /></div>
                  <div className="flex items-center"><span className="w-8">1h</span><span className="h-px flex-1 bg-border/60" /></div>
                  <div className="flex items-center"><span className="w-8">0h</span><span className="h-px flex-1 bg-border/60" /></div>
                </div>
                {weeklyStudy.map((day, index) => (
                  <div className="z-10 flex h-full flex-col items-center justify-end gap-2" key={`${day.day}-${index}`}>
                    <span className="text-[10px] font-medium text-muted-foreground">{day.hours}</span>
                    <div className="flex h-[130px] w-full items-end justify-center">
                      <div
                        className={`study-chart-bar w-full max-w-9 rounded-t-sm ${index === 5 ? "bg-primary" : "bg-chart-1/75"} ${day.bar}`}
                        aria-label={`${day.hours} on ${day.day}`}
                      />
                    </div>
                    <span className={`text-[10px] font-semibold ${index === 5 ? "text-primary" : "text-muted-foreground"}`}>{day.day}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-lg border border-border bg-card p-5 sm:p-6">
              <div className="mb-6 flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-base font-bold">Course progress</h2>
                  <p className="mt-1.5 text-xs text-muted-foreground">Keep the momentum across your subjects</p>
                </div>
                <Button variant="ghost" size="icon" aria-label="Course progress options" className="-mr-2 -mt-2 size-8 text-muted-foreground">
                  <ChevronDown className="size-4" />
                </Button>
              </div>
              <div className="space-y-5">
                {courses.map((course) => (
                  <div key={course.name}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold">{course.name}</p>
                        <p className="mt-1 truncate text-[10px] text-muted-foreground">{course.detail}</p>
                      </div>
                      <span className="shrink-0 text-xs font-bold tabular-nums">{course.progress}%</span>
                    </div>
                    <div
                      className="h-1.5 overflow-hidden rounded-full bg-secondary"
                      role="progressbar"
                      aria-label={`${course.name} course progress`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={course.progress}
                    >
                      <div className={`h-full rounded-full ${course.color}`} style={{ width: `${course.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                  <GraduationCap className="size-4" /> 3 active subjects
                </div>
                <Button variant="ghost" size="sm" className="h-7 gap-1 px-2 text-[11px] text-primary">
                  View progress <ArrowRight className="size-3.5" />
                </Button>
              </div>
            </article>
          </section>

          <section className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.8fr)]">
            <article className="rounded-lg border border-border bg-card p-5 sm:p-6">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-base font-bold">Today’s focus</h2>
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                      {completedCount} OF 3 DONE
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">A steady session is a good session.</p>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" aria-label="Previous day" className="size-8 text-muted-foreground">
                    <ChevronLeft />
                  </Button>
                  <Button variant="ghost" size="icon" aria-label="Next day" className="size-8 text-muted-foreground">
                    <ChevronRight />
                  </Button>
                </div>
              </div>
              <div className="divide-y divide-border">
                {initialTasks.map((task) => {
                  const TaskIcon = task.icon;
                  const complete = completedTasks.includes(task.id);
                  return (
                    <div className="flex items-center gap-3 py-4 first:pt-1 last:pb-1" key={task.id}>
                      <Button
                        variant={complete ? "default" : "outline"}
                        size="icon"
                        aria-label={complete ? `Mark ${task.title} incomplete` : `Mark ${task.title} complete`}
                        aria-pressed={complete}
                        onClick={() => toggleTask(task.id)}
                        className={`size-8 shrink-0 rounded-full ${complete ? "" : "border-border text-muted-foreground"}`}
                      >
                        {complete ? <Check className="size-4" /> : <span className="size-2 rounded-full border border-current" />}
                      </Button>
                      <div className={`flex min-w-0 flex-1 items-center gap-3 ${complete ? "opacity-55" : ""}`}>
                        <div className="hidden size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-muted-foreground sm:flex">
                          <TaskIcon className="size-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className={`truncate text-xs font-semibold ${complete ? "line-through" : ""}`}>{task.title}</p>
                          <p className="mt-1 truncate text-[10px] text-muted-foreground">{task.course}</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[10px] text-muted-foreground">{task.duration}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                <p className="text-[11px] text-muted-foreground">3 more activities in your plan</p>
                <Button variant="ghost" size="sm" className="h-7 gap-1 px-2 text-[11px] text-primary">
                  Open planner <ArrowRight className="size-3.5" />
                </Button>
              </div>
            </article>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              <article className="relative overflow-hidden rounded-lg border border-border bg-card p-5 sm:p-6">
                <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full border-b border-l border-chart-4/10" />
                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-warning">UP NEXT</p>
                    <h2 className="mt-2 font-display text-base font-bold">Discrete Mathematics</h2>
                    <p className="mt-1 text-xs text-muted-foreground">Midterm assessment</p>
                  </div>
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-warning/10 text-warning">
                    <CalendarDays className="size-5" />
                  </div>
                </div>
                <div className="relative mt-5 flex items-end justify-between border-t border-border pt-4">
                  <div>
                    <p className="font-display text-3xl font-bold tabular-nums">12<span className="ml-1.5 text-sm font-semibold text-muted-foreground">days</span></p>
                    <p className="mt-1 text-[10px] text-muted-foreground">Until your next assessment</p>
                  </div>
                  <Button variant="outline" size="sm" className="h-8 gap-1.5 text-[11px]">
                    Review plan <ArrowRight className="size-3.5" />
                  </Button>
                </div>
              </article>

              <article className="rounded-lg border border-border bg-card p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-base font-bold">Recent activity</h2>
                    <p className="mt-1 text-xs text-muted-foreground">Your learning, lately</p>
                  </div>
                  <Button variant="ghost" size="icon" aria-label="Recent activity options" className="size-8 text-muted-foreground">
                    <ChevronDown className="size-4" />
                  </Button>
                </div>
                <div className="space-y-4">
                  <ActivityRow icon={Award} color="text-warning" background="bg-warning/10" title="Quiz completed" detail="Data Structures · 9/10" time="2h ago" />
                  <ActivityRow icon={BookOpenCheck} color="text-chart-2" background="bg-chart-2/10" title="Study session" detail="Engineering Math · 42 min" time="Yesterday" />
                  <ActivityRow icon={Zap} color="text-chart-3" background="bg-chart-3/10" title="Revision streak" detail="Six days in a row" time="Yesterday" />
                </div>
              </article>
            </div>
          </section>

          <div className="mt-8 flex flex-col gap-2 border-t border-border/70 pt-5 text-[10px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>CampusMind <span className="mx-1.5 text-border">/</span> Keep showing up for your future self.</p>
            <div className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-positive" /> Study space is ready</div>
          </div>
        </div>
      </main>
    </div>
  );
}

function MetricCard({
  label,
  value,
  note,
  change,
  icon: Icon,
  accent,
  iconBackground,
}: {
  label: string;
  value: string;
  note: string;
  change: string;
  icon: LucideIcon;
  accent: string;
  iconBackground: string;
}) {
  return (
    <article className="rounded-lg border border-border bg-card p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-muted-foreground">{label}</p>
          <p className="mt-3 font-display text-[25px] font-bold leading-none tabular-nums">{value}</p>
        </div>
        <div className={`flex size-9 shrink-0 items-center justify-center rounded-md ${iconBackground} ${accent}`}>
          <Icon className="size-[18px]" />
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <p className="truncate text-[10px] text-muted-foreground">{note}</p>
        <span className={`shrink-0 text-[10px] font-semibold ${accent}`}>{change}</span>
      </div>
    </article>
  );
}

function ActivityRow({
  icon: Icon,
  color,
  background,
  title,
  detail,
  time,
}: {
  icon: LucideIcon;
  color: string;
  background: string;
  title: string;
  detail: string;
  time: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className={`flex size-8 shrink-0 items-center justify-center rounded-md ${background} ${color}`}>
        <Icon className="size-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[11px] font-semibold">{title}</p>
        <p className="mt-0.5 truncate text-[10px] text-muted-foreground">{detail}</p>
      </div>
      <span className="shrink-0 text-[10px] text-muted-foreground">{time}</span>
    </div>
  );
}