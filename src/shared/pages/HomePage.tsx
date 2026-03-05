import { Link } from "react-router-dom";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Rocket, ShieldCheck, Palette, Zap, Layout, Database, Globe, Code } from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-12 pb-10">
      {/* HERO SECTION */}
      <section className="text-center space-y-6 py-12 md:py-20 lg:py-24">
        <Badge variant="secondary" className="px-4 py-1 text-sm rounded-full mb-4">
          🚀 ReactJS Bootcamp 2024
        </Badge>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Master Modern{" "}
          <span className="bg-linear-to-r from-info to-primary bg-clip-text text-transparent">React Development</span>
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Build professional, scalable web applications with the modern stack: Typescript, Tailwind v4, shadcn/ui, and
          Zustand.
        </p>

        <div className="flex items-center justify-center gap-4 pt-4">
          <Button size="lg" className="h-12 px-8 text-base" asChild>
            <Link to="/login">Get Started</Link>
          </Button>
          <Button size="lg" variant="outline" className="h-12 px-8 text-base" asChild>
            <Link to="https://github.com/kat-minh/react" target="_blank">
              View Source
            </Link>
          </Button>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Key Features</h2>
            <p className="text-muted-foreground mt-1">What makes this project special?</p>
          </div>
          <Button variant="ghost" asChild>
            <Link to="/profile">View Demo &rarr;</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: UI/UX */}
          <Card className="hover:shadow-lg transition-all hover:-translate-y-1 border-primary/20">
            <CardHeader>
              <div className="w-12 h-12 bg-info/20 text-info rounded-lg flex items-center justify-center mb-4">
                <Palette className="w-6 h-6" />
              </div>
              <CardTitle>Modern UI/UX</CardTitle>
              <CardDescription>Tailwind v4 & shadcn/ui</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Beautiful, accessible components with dark mode support. Zero-config theme variables and glassmorphism
                effects.
              </p>
            </CardContent>
          </Card>

          {/* Card 2: State Management */}
          <Card className="hover:shadow-lg transition-all hover:-translate-y-1 border-primary/20">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/20 text-primary rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <CardTitle>Zustand State</CardTitle>
              <CardDescription>Global State Manager</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Lightweight replacement for Redux. Supports persistence (localStorage), selectors for optimization, and
                devtools.
              </p>
            </CardContent>
          </Card>

          {/* Card 3: Auth System */}
          <Card className="hover:shadow-lg transition-all hover:-translate-y-1 border-primary/20">
            <CardHeader>
              <div className="w-12 h-12 bg-success/20 text-success rounded-lg flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <CardTitle>Secure Auth</CardTitle>
              <CardDescription>JWT & Auto Refresh</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Full auth flow with Guards (Protected Routes). Axios interceptors automatically handle 401 & refresh
                tokens.
              </p>
            </CardContent>
          </Card>

          {/* Card 4: Architecture */}
          <Card className="hover:shadow-lg transition-all hover:-translate-y-1 border-primary/20">
            <CardHeader>
              <div className="w-12 h-12 bg-warning/20 text-warning rounded-lg flex items-center justify-center mb-4">
                <Layout className="w-6 h-6" />
              </div>
              <CardTitle>Clean Architecture</CardTitle>
              <CardDescription>Scalable Folder Structure</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Separation of concerns: UI, Logic (Hooks/Stores), and Data (API Service Layer) are clearly organized.
              </p>
            </CardContent>
          </Card>

          {/* Card 5: Networking */}
          <Card className="hover:shadow-lg transition-all hover:-translate-y-1 border-primary/20">
            <CardHeader>
              <div className="w-12 h-12 bg-info/20 text-info rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6" />
              </div>
              <CardTitle>API Layer</CardTitle>
              <CardDescription>Centralized Networking</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Axios instance with centralized error handling and response normalization. Type-safe API calls.
              </p>
            </CardContent>
          </Card>

          {/* Card 6: Performance */}
          <Card className="hover:shadow-lg transition-all hover:-translate-y-1 border-primary/20">
            <CardHeader>
              <div className="w-12 h-12 bg-destructive/20 text-destructive rounded-lg flex items-center justify-center mb-4">
                <Rocket className="w-6 h-6" />
              </div>
              <CardTitle>High Performance</CardTitle>
              <CardDescription>Vite & Optimization</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Blazing fast HMR with Vite. Optimized builds. Code splitting and lazy loading ready.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* STACK ICONS */}
      <section className="py-12 border-t mt-8">
        <p className="text-center text-sm font-semibold text-muted-foreground mb-8 uppercase tracking-widest">
          Powered By
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex flex-col items-center gap-2">
            <div className="p-3 bg-info/20 rounded-full">
              <Database className="w-6 h-6 text-info" />
            </div>
            <span className="text-xs font-medium">React 19</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="p-3 bg-info/20 rounded-full">
              <Code className="w-6 h-6 text-info" />
            </div>
            <span className="text-xs font-medium">TypeScript</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="p-3 bg-info/20 rounded-full">
              <Palette className="w-6 h-6 text-info" />
            </div>
            <span className="text-xs font-medium">Tailwind v4</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="p-3 bg-info/20 rounded-full">
              <Zap className="w-6 h-6 text-info" />
            </div>
            <span className="text-xs font-medium">Vite</span>
          </div>
        </div>
      </section>
    </div>
  );
}
