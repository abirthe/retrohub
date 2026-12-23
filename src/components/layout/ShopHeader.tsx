import { useState } from "react";
import {
  ShoppingCart,
  User,
  LogOut,
  Menu,
  X,
  LayoutDashboard,
  Store,
  Sparkles,
  Zap,
  Wrench,
  KeyRound,
  MessageSquare,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/contexts/CartContext";
import { useAdmin } from "@/hooks/useAdmin";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { PendingPaymentBanner } from "@/components/orders/PendingPaymentBanner";
import { isProtectedSignOutRoute } from "@/lib/authUtils";
import { STORE, wordmarkParts } from "@/config/store";

const ShopHeader = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const isAdminPage = location.pathname.startsWith("/admin");
  const { user, signOut } = useAuth();
  const { totalItems } = useCart();
  const { isAdmin } = useAdmin();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  const handleSignOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    closeMobile();
    try {
      await signOut();
      queryClient.clear();
      toast({
        title: "Signed Out",
        description: "You have been signed out successfully.",
      });

      // Redirect away from account-specific or protected pages to home
      if (isProtectedSignOutRoute(location.pathname)) {
        navigate("/", { replace: true });
      }
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Failed to sign out. Please try again.";
      toast({
        title: "Sign Out Error",
        description: message,
        variant: "destructive",
      });
    } finally {
      setIsSigningOut(false);
    }
  };

  const handleHomeClick = () => {
    closeMobile();
    if (location.pathname === "/" && !location.search) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 glass border-b border-border/50">
      <PendingPaymentBanner />
      <div className="container flex h-16 items-center justify-between gap-2">
        {/* Brand Name & Logo */}
        <Link
          to="/"
          onClick={handleHomeClick}
          className="flex items-center gap-2.5 group shrink-0 select-none cursor-pointer"
        >
          <img
            src="/images/logo-monogram.jpg"
            alt={STORE.name}
            width="32"
            height="32"
            decoding="async"
            draggable={false}
            className="h-8 w-8 rounded-lg object-cover ring-1 ring-primary/40 shadow-[0_0_12px_rgba(0,240,255,0.25)] transition-all duration-300 pointer-events-none select-none group-hover:scale-105 group-hover:ring-primary group-hover:shadow-[0_0_16px_rgba(0,240,255,0.4)]"
          />
          <span className="font-display text-xl font-extrabold tracking-wider text-foreground transition-transform group-hover:scale-[1.02] pointer-events-none select-none">
            {(() => { const [a, b] = wordmarkParts(); return <><span className="text-primary">{a}</span>{b}</>; })()}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-3">
          <Button
            asChild
            variant={
              !isAdminPage && location.pathname === "/" && !location.search
                ? "default"
                : "ghost"
            }
            size="sm"
            className={
              !isAdminPage && location.pathname === "/" && !location.search
                ? "gradient-primary font-display text-xs tracking-wider"
                : "font-display text-xs tracking-wider text-muted-foreground hover:text-white"
            }
          >
            <Link to="/" onClick={handleHomeClick}>
              Shop
            </Link>
          </Button>
          <Button
            asChild
            variant={
              location.search.includes("category=topup") ? "default" : "ghost"
            }
            size="sm"
            className={
              location.search.includes("category=topup")
                ? "gradient-primary font-display text-xs tracking-wider"
                : "font-display text-xs tracking-wider text-muted-foreground hover:text-white"
            }
          >
            <Link to="/?category=topup">
              <Zap className="h-3.5 w-3.5 mr-1.5 text-yellow-400" />
              Top-up
            </Link>
          </Button>
          <Button
            asChild
            variant={
              location.search.includes("category=rent")
                ? "default"
                : "ghost"
            }
            size="sm"
            className={
              location.search.includes("category=rent")
                ? "gradient-primary font-display text-xs tracking-wider"
                : "font-display text-xs tracking-wider text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10"
            }
          >
            <Link to="/?category=rent">
              <KeyRound className="h-3.5 w-3.5 mr-1.5 text-emerald-400" />
              Game rent
            </Link>
          </Button>
          <Button
            asChild
            variant={
              location.search.includes("category=service")
                ? "default"
                : "ghost"
            }
            size="sm"
            className={
              location.search.includes("category=service")
                ? "gradient-primary font-display text-xs tracking-wider"
                : "font-display text-xs tracking-wider text-muted-foreground hover:text-white"
            }
          >
            <Link to="/?category=service">
              <Wrench className="h-3.5 w-3.5 mr-1.5 text-cyan-400" />
              Services
            </Link>
          </Button>
          <Button
            asChild
            variant={
              location.pathname === "/custom-order" ? "default" : "ghost"
            }
            size="sm"
            className={
              location.pathname === "/custom-order"
                ? "gradient-primary font-display text-xs tracking-wider"
                : "font-display text-xs tracking-wider text-muted-foreground hover:text-white"
            }
          >
            <Link to="/custom-order">
              Custom order
            </Link>
          </Button>
          {isAdmin && (
            <Button
              asChild
              variant={isAdminPage ? "default" : "ghost"}
              size="sm"
              className={
                isAdminPage
                  ? "gradient-primary font-display text-xs tracking-wider"
                  : "font-display text-xs tracking-wider"
              }
            >
              <Link to="/admin">
                Admin
              </Link>
            </Button>
          )}

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Account menu"
                  className="border-primary/30 hover:border-primary"
                >
                  <User className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="bg-card border-border"
              >
                <DropdownMenuItem
                  disabled
                  className="text-xs text-muted-foreground"
                >
                  {user.email}
                </DropdownMenuItem>
                <Link to="/orders">
                  <DropdownMenuItem className="cursor-pointer">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    My orders
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuItem
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                  className="text-destructive cursor-pointer focus:text-destructive"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  {isSigningOut ? "Signing out…" : "Sign out"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-primary/30 hover:border-primary font-display text-xs tracking-wider"
            >
              <Link to="/auth">
                Sign in
              </Link>
            </Button>
          )}

          <Button
            asChild
            variant="outline"
            size="icon"
            className="relative border-primary/30 hover:border-primary"
          >
            <Link to="/checkout" aria-label={totalItems > 0 ? `Cart, ${totalItems} ${totalItems === 1 ? "item" : "items"}` : "Cart"}>
              <ShoppingCart className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full gradient-accent text-[10px] font-bold flex items-center justify-center text-accent-foreground" aria-hidden="true">
                  {totalItems}
                </span>
              )}
            </Link>
          </Button>
        </nav>

        {/* Mobile right cluster */}
        <div className="flex sm:hidden items-center gap-2">
          {/* Cart icon always visible on mobile */}
          <Button
            asChild
            variant="outline"
            size="icon"
            className="relative border-primary/30 hover:border-primary h-9 w-9"
          >
            <Link to="/checkout" onClick={closeMobile} aria-label={totalItems > 0 ? `Cart, ${totalItems} ${totalItems === 1 ? "item" : "items"}` : "Cart"}>
              <ShoppingCart className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full gradient-accent text-[10px] font-bold flex items-center justify-center text-accent-foreground" aria-hidden="true">
                  {totalItems}
                </span>
              )}
            </Link>
          </Button>

          {/* Hamburger */}
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 border border-white/10"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "sm:hidden overflow-hidden transition-all duration-300 ease-in-out",
          mobileOpen ? "max-h-[80vh] border-b border-border/50" : "max-h-0",
        )}
      >
        <nav className="container py-4 flex flex-col gap-1 overflow-y-auto max-h-[80vh]">
          <Link
            to="/"
            onClick={closeMobile}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-display tracking-wide transition-colors",
              !isAdminPage && location.pathname !== "/custom-order"
                ? "bg-primary/10 text-primary border border-primary/20"
                : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
            )}
          >
            <Store className="h-4 w-4" />
            Shop
          </Link>

          <Link
            to="/?category=topup"
            onClick={closeMobile}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-display tracking-wide transition-colors",
              location.search.includes("category=topup")
                ? "bg-primary/10 text-primary border border-primary/20"
                : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
            )}
          >
            <Zap className="h-4 w-4 text-yellow-400" />
            Top-up
          </Link>

          <Link
            to="/?category=rent"
            onClick={closeMobile}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-display tracking-wide transition-colors",
              location.search.includes("category=rent")
                ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
            )}
          >
            <KeyRound className="h-4 w-4 text-emerald-400" />
            Game rent
          </Link>

          <Link
            to="/?category=service"
            onClick={closeMobile}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-display tracking-wide transition-colors",
              location.search.includes("category=service")
                ? "bg-primary/10 text-primary border border-primary/20"
                : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
            )}
          >
            <Wrench className="h-4 w-4 text-cyan-400" />
            Services
          </Link>

          <Link
            to="/custom-order"
            onClick={closeMobile}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-display tracking-wide transition-colors",
              location.pathname === "/custom-order"
                ? "bg-primary/10 text-primary border border-primary/20"
                : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
            )}
          >
            <MessageSquare className="h-4 w-4 text-primary" />
            Custom order
          </Link>

          {isAdmin && (
            <Link
              to="/admin"
              onClick={closeMobile}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-display tracking-wide transition-colors",
                isAdminPage
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
              )}
            >
              <LayoutDashboard className="h-4 w-4" />
              Admin
            </Link>
          )}

          {user && (
            <Link
              to="/orders"
              onClick={closeMobile}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-display tracking-wide text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors"
            >
              <ShoppingCart className="h-4 w-4" />
              My orders
            </Link>
          )}

          <div className="border-t border-border/30 mt-1 pt-2">
            {user ? (
              <div>
                <p className="px-4 py-1 text-xs text-muted-foreground truncate">
                  {user.email}
                </p>
                <button
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-display tracking-wide text-destructive hover:bg-destructive/10 transition-colors disabled:opacity-50"
                >
                  <LogOut className="h-4 w-4" />
                  {isSigningOut ? "Signing out…" : "Sign out"}
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                onClick={closeMobile}
                className="flex items-center justify-center gap-2 mx-2 py-3 rounded-xl text-sm font-display tracking-wider gradient-primary text-primary-foreground"
              >
                <User className="h-4 w-4" />
                Sign in or register
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default ShopHeader;
