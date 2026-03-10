import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useTheme } from "next-themes";
import {
  Search,
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  Moon,
  Sun,
  Menu,
  X,
  Heart,
  Bell,
  Settings,
  LogOut,
  User as UserIcon,
  ShieldCheck
} from "lucide-react";
import { useEffect, useState } from "react";
import { getStorageItem, setStorageItem, initializeMockData, type User } from "../lib/mockData";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Badge } from "./ui/badge";

export function Layout() {
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationCount] = useState(3);

  useEffect(() => {
    initializeMockData();
    const user = getStorageItem<User | null>("currentUser", null);
    setCurrentUser(user);
  }, []);

  const handleLogout = () => {
    setStorageItem("currentUser", null);
    setCurrentUser(null);
    navigate("/");
  };

  const isActive = (path: string) => location.pathname === path;

  const NavLinks = () => (
    <>
      <Link
        to="/"
        className={`px-4 py-2 rounded-md transition-colors ${isActive("/") ? "bg-primary text-primary-foreground" : "hover:bg-accent"
          }`}
      >
        Home
      </Link>
      <Link
        to="/courses"
        className={`px-4 py-2 rounded-md transition-colors ${isActive("/courses") ? "bg-primary text-primary-foreground" : "hover:bg-accent"
          }`}
      >
        Courses
      </Link>
      {currentUser?.role === "student" && (
        <Link
          to="/student/dashboard"
          className={`px-4 py-2 rounded-md transition-colors ${isActive("/student/dashboard") ? "bg-primary text-primary-foreground" : "hover:bg-accent"
            }`}
        >
          My Learning
        </Link>
      )}
      {currentUser?.role === "instructor" && (
        <Link
          to="/instructor/dashboard"
          className={`px-4 py-2 rounded-md transition-colors ${isActive("/instructor/dashboard") ? "bg-primary text-primary-foreground" : "hover:bg-accent"
            }`}
        >
          Instructor
        </Link>
      )}
      {currentUser?.role === "admin" && (
        <Link
          to="/admin"
          className={`px-4 py-2 rounded-md transition-colors ${isActive("/admin") ? "bg-primary text-primary-foreground" : "hover:bg-accent"
            }`}
        >
          Admin Panel
        </Link>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">AcademyLearn</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-2">
              <NavLinks />
            </nav>

            {/* Search and Actions */}
            <div className="flex items-center space-x-2">
              {/* Search - Hidden on mobile */}
              <div className="hidden lg:flex relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search courses..."
                  className="w-64 pl-9"
                  onClick={() => navigate("/courses")}
                />
              </div>

              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>

              {currentUser ? (
                <>
                  {/* Notifications */}
                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    {notificationCount > 0 && (
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                        {notificationCount}
                      </Badge>
                    )}
                  </Button>

                  {/* User Menu */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                        <Avatar>
                          <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                          <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuLabel>
                        <div className="flex flex-col space-y-1">
                          <p className="text-sm font-medium">{currentUser.name}</p>
                          <p className="text-xs text-muted-foreground">{currentUser.email}</p>
                        </div>
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {currentUser.role === "student" && (
                        <DropdownMenuItem onClick={() => navigate("/student/dashboard")}>
                          <LayoutDashboard className="mr-2 h-4 w-4" />
                          Dashboard
                        </DropdownMenuItem>
                      )}
                      {currentUser.role === "instructor" && (
                        <DropdownMenuItem onClick={() => navigate("/instructor/dashboard")}>
                          <BookOpen className="mr-2 h-4 w-4" />
                          Instructor Dashboard
                        </DropdownMenuItem>
                      )}
                      {currentUser.role === "admin" && (
                        <DropdownMenuItem onClick={() => navigate("/admin")}>
                          <ShieldCheck className="mr-2 h-4 w-4" />
                          Admin Panel
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem>
                        <UserIcon className="mr-2 h-4 w-4" />
                        Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Heart className="mr-2 h-4 w-4" />
                        Wishlist
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Log out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <div className="hidden md:flex items-center space-x-2">
                  <Button variant="ghost" onClick={() => navigate("/login")}>
                    Log in
                  </Button>
                  <Button onClick={() => navigate("/signup")}>Sign up</Button>
                </div>
              )}

              {/* Mobile Menu */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild className="md:hidden">
                  <Button variant="ghost" size="icon">
                    {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-64">
                  <nav className="flex flex-col space-y-4 mt-8">
                    <NavLinks />
                    {!currentUser && (
                      <>
                        <Button variant="outline" onClick={() => navigate("/login")}>
                          Log in
                        </Button>
                        <Button onClick={() => navigate("/signup")}>Sign up</Button>
                      </>
                    )}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t bg-background mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <GraduationCap className="h-6 w-6 text-primary" />
                <span className="font-bold">AcademyLearn</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering learners worldwide with quality online education.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/courses" className="hover:text-foreground">Browse Courses</Link></li>
                <li><Link to="#" className="hover:text-foreground">Become Instructor</Link></li>
                <li><Link to="#" className="hover:text-foreground">Enterprise</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="#" className="hover:text-foreground">Help Center</Link></li>
                <li><Link to="#" className="hover:text-foreground">Contact Us</Link></li>
                <li><Link to="#" className="hover:text-foreground">Privacy Policy</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="#" className="hover:text-foreground">About Us</Link></li>
                <li><Link to="#" className="hover:text-foreground">Careers</Link></li>
                <li><Link to="#" className="hover:text-foreground">Blog</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 AcademyLearn. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
