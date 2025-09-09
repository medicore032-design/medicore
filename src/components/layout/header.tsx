
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HeartPulse,
  LayoutDashboard,
  Newspaper,
  Pill,
  ShieldCheck,
  Biohazard,
  LogIn,
  Menu,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";


const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/medicines", label: "Medicines", icon: Pill },
  { href: "/diseases", label: "Diseases", icon: Biohazard },
  { href: "/news", label: "Health News", icon: Newspaper },
  { href: "/precautions", label: "Precautions", icon: ShieldCheck },
];

function NavLink({ href, label, currentPath }: { href: string; label: string; currentPath: string; }) {
    const isActive = currentPath === href;
    return (
        <Link
            href={href}
            className={cn(
                "relative text-foreground/60 transition-colors hover:text-foreground/80",
                isActive && "text-foreground"
            )}
            >
            {label}
            {isActive && (
                 <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-primary transition-all" />
            )}
        </Link>
    );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isSheetOpen, setSheetOpen] = useState(false);
  const username = "Guest User";

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center gap-2">
          <HeartPulse className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold text-foreground">
            MediCore
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-base font-medium md:flex">
          {menuItems.map(({ href, label }) => (
             <NavLink key={label} href={href} label={label} currentPath={pathname} />
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-4">
           <Link href="/login" passHref className="hidden md:inline-flex">
              <Button variant="outline" className="transition-all hover:scale-105">
                <LogIn className="mr-2" />
                Login / Signup
              </Button>
            </Link>
            <span className="text-sm font-medium text-primary">{username}</span>
           <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
               <Link href="/" className="mr-6 flex items-center gap-2 mb-6" onClick={() => setSheetOpen(false)}>
                <HeartPulse className="h-8 w-8 text-primary" />
                <span className="font-headline text-2xl font-bold text-foreground">
                    MediCore
                </span>
                </Link>
              <div className="flex flex-col gap-1">
                {menuItems.map(({ href, label, icon: Icon }) => (
                  <SheetClose asChild key={label}>
                    <Link
                      href={href}
                      className={cn(
                        "flex items-center gap-3 rounded-md p-3 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                        pathname === href && "bg-accent text-accent-foreground"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                      {label}
                    </Link>
                  </SheetClose>
                ))}
                 <hr className="my-3"/>
                 <SheetClose asChild>
                    <Link href="/login" passHref>
                        <Button variant="outline" className="w-full">
                            <LogIn className="mr-2" />
                            Login / Signup
                        </Button>
                    </Link>
                 </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
