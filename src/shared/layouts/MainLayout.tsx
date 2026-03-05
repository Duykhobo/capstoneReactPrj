import { Outlet, Link, useLocation } from "react-router-dom";
import { useAuthStore } from "@/features/auth/store";
import { Button } from "@/shared/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/shared/components/ui/navigation-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/shared/components/ui/alert-dialog";
import ThemeToggle from "@/shared/components/ui/theme-toggle";
import { useLogoutMutation } from "@/features/auth/hooks/useLogout";
import { cn } from "@/lib/utils";

export default function MainLayout() {
  const accessToken = useAuthStore((state) => state.accessToken);

  const location = useLocation();
  const logoutMutation = useLogoutMutation();

  return (
    <div className="min-h-screen flex flex-col">
      {/* HEADER with glassmorphism */}
      <header className="border-b bg-background sticky top-0 z-50 w-full shadow-sm">
        <div className="max-w-4xl mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" className="text-xl font-bold tracking-tight hover:text-primary transition-colors">
            ShopApp
          </Link>

          <div className="flex items-center gap-4">
            {/* Navigation Menu */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      to="/"
                      className={cn(
                        navigationMenuTriggerStyle(),
                        location.pathname === "/" && "bg-primary/10 text-primary font-medium",
                      )}
                    >
                      Home
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      to="/profile"
                      className={cn(
                        navigationMenuTriggerStyle(),
                        location.pathname === "/profile" && "bg-primary/10 text-primary font-medium",
                      )}
                    >
                      Profile
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      to="/rituals"
                      className={cn(
                        navigationMenuTriggerStyle(),
                        location.pathname === "/rituals" && "bg-primary/10 text-primary font-medium",
                      )}
                    >
                      Rituals
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Logout Dialog */}
            <ThemeToggle />
            {accessToken ? (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="sm">
                    Logout
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Logout</AlertDialogTitle>
                    <AlertDialogDescription>Session will end and you need to login again.</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => logoutMutation.mutate()} variant="destructive">
                      Logout
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            ) : (
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login">Login</Link>
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full p-6">
        <Outlet />
      </main>

      <footer className="border-t bg-muted/40 py-6 text-center text-sm text-muted-foreground">
        <p>© 2024 ShopApp - ReactJS Course</p>
        <p className="mt-2">Built with shadcn/ui & Tailwind CSS</p>
      </footer>
    </div>
  );
}
