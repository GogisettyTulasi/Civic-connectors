import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Building2, LogOut } from "lucide-react";
import { getCurrentUser, signOut } from "@/utils/mockAuth";

const Navbar = () => {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const handleSignOut = () => {
    signOut();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Building2 className="h-6 w-6 text-primary" />
          <div className="flex flex-col">
            <span className="text-lg font-semibold leading-none">FEDF-PS08</span>
            <span className="text-xs text-muted-foreground">Civic Engagement Platform</span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          {currentUser ? (
            <>
              <div className="hidden sm:flex items-center gap-2 mr-2">
                <span className="text-sm text-muted-foreground">Signed in as</span>
                <span className="text-sm font-medium text-foreground">{currentUser.fullName}</span>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary capitalize">
                  {currentUser.role}
                </span>
              </div>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" size="sm" asChild>
                <Link to="/signin">Sign In</Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/signup">Sign Up</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
