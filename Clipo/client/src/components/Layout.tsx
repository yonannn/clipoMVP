import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useMyProfile } from "@/hooks/use-profiles";
import { 
  LayoutDashboard, 
  Video, 
  User, 
  LogOut, 
  Menu,
  Star,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { user, logout } = useAuth();
  const { data: profile } = useMyProfile();
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isBrand = profile?.role === 'brand';
  const isClipper = profile?.role === 'clipper';

  const navItems = [
    { 
      label: "Dashboard", 
      href: "/dashboard", 
      icon: LayoutDashboard,
      show: true 
    },
    { 
      label: "My Portfolio", 
      href: "/portfolio", 
      icon: Video,
      show: isClipper 
    },
    { 
      label: "My Reviews", 
      href: "/reviews", 
      icon: Star,
      show: isClipper 
    },
    { 
      label: "Browse Clippers", 
      href: "/clippers", 
      icon: Users,
      show: isBrand 
    },
    { 
      label: "Profile", 
      href: "/profile", 
      icon: User,
      show: true 
    },
  ];

  const filteredNav = navItems.filter(item => item.show);

  const NavContent = () => (
    <div className="flex flex-col h-full">
      <div className="px-6 py-8 border-b border-border/50">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
            C
          </div>
          <span className="text-2xl font-display font-bold text-gradient">Clipo</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {filteredNav.map((item) => {
          const isActive = location === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-primary/10 text-primary font-semibold shadow-inner shadow-primary/5" 
                  : "text-muted-foreground hover:text-foreground hover:bg-card/50"
              )}
              onClick={() => setMobileOpen(false)}
              data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary transition-colors")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border/50 bg-card/30">
        <div className="flex items-center gap-3 mb-4">
          <Avatar className="w-10 h-10 border border-primary/20">
            <AvatarImage src={user?.profileImageUrl || undefined} />
            <AvatarFallback>{user?.firstName?.charAt(0) || 'U'}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate text-foreground">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="text-xs text-muted-foreground capitalize">
              {profile?.role || 'Member'}
            </p>
          </div>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10 hover:border-destructive/20 transition-colors"
          onClick={() => logout()}
          data-testid="button-logout"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Log Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 border-r border-border/50 bg-card/20 backdrop-blur-xl fixed h-full z-30">
        <NavContent />
      </aside>

      {/* Mobile Sidebar */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="p-0 bg-background border-r border-border/50 w-64">
          <NavContent />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 min-h-screen flex flex-col relative overflow-hidden">
        {/* Mobile Header */}
        <div className="lg:hidden h-16 border-b border-border/50 flex items-center px-4 justify-between bg-background/80 backdrop-blur-md sticky top-0 z-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">C</div>
            <span className="font-display font-bold text-xl">Clipo</span>
          </Link>
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(true)} data-testid="button-mobile-menu">
            <Menu className="w-6 h-6" />
          </Button>
        </div>

        <div className="flex-1 p-4 md:p-8 lg:p-10 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
