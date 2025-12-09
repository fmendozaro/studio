import { Menu, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <a className="flex items-center gap-2" href="#">
          <Zap className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold font-headline">FocusFlow</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
            Features
          </a>
          <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
            Pricing
          </a>
          <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">
            About
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Button className="hidden sm:inline-flex">Get Extension</Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="grid gap-6 text-lg font-medium mt-8">
                <a className="flex items-center gap-2 text-lg font-semibold" href="#">
                  <Zap className="h-6 w-6 text-primary" />
                  <span className="font-bold">FocusFlow</span>
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground">
                  Features
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground">
                  Pricing
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground">
                  About
                </a>
              </nav>
              <Button className="w-full mt-8">Get Extension</Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
