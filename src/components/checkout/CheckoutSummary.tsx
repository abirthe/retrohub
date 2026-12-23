import { CreditCard, ShieldCheck, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { STORE } from "@/config/store";

export interface CheckoutSummaryProps {
  totalPrice: number;
  loading: boolean;
  onCheckout: () => void;
  hasTopup?: boolean;
  termsAccepted?: boolean;
  setTermsAccepted?: (val: boolean) => void;
  canCheckout?: boolean;
  isAuthenticated?: boolean;
  onSignIn?: () => void;
}

export const CheckoutSummary = ({
  totalPrice,
  loading,
  onCheckout,
  hasTopup = false,
  termsAccepted = false,
  setTermsAccepted,
  canCheckout = true,
  isAuthenticated = true,
  onSignIn,
}: CheckoutSummaryProps) => {
  return (
    <Card className="bg-card/80 backdrop-blur-xl border-white/10 border shadow-2xl sticky top-24">
      <CardHeader className="pb-4">
        <CardTitle className="font-display text-lg tracking-wider">
          Order Summary
        </CardTitle>
        <CardDescription>Review your order before paying</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-display">৳{totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Handling</span>
            <span className="font-display text-success">Free</span>
          </div>
          <Separator className="bg-white/10" />
          <div className="flex justify-between items-end">
            <span className="font-display font-medium">Total</span>
            <span className="font-display text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              ৳{totalPrice.toFixed(2)}
            </span>
          </div>
        </div>

        {hasTopup && (
          <div className="flex items-start gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
            <Checkbox
              id="terms"
              checked={termsAccepted}
              onCheckedChange={(checked) =>
                setTermsAccepted?.(checked as boolean)
              }
              className="mt-0.5"
            />
            <label
              htmlFor="terms"
              className="text-xs text-muted-foreground leading-tight cursor-pointer"
            >
              I agree that the authority won't be responsible for misinformation
              (e.g. wrong Game ID) and such cases are{" "}
              <strong className="text-destructive font-semibold">
                not refundable
              </strong>
              .
            </label>
          </div>
        )}

        {!isAuthenticated ? (
          <Button
            onClick={onSignIn}
            className="w-full h-12 gradient-primary font-display text-sm tracking-wider gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 relative overflow-hidden group"
            size="lg"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <LogIn className="h-4 w-4" />
            Sign in to complete order
          </Button>
        ) : (
          <Button
            onClick={onCheckout}
            className="w-full h-12 gradient-primary font-display text-sm tracking-wider gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 relative overflow-hidden group"
            size="lg"
            disabled={loading || !canCheckout}
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            {loading ? (
              <>
                <div className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <CreditCard className="h-4 w-4" />
                Proceed to Payment
              </>
            )}
          </Button>
        )}

        <div className="rounded-lg bg-secondary/30 p-3.5 space-y-2 border border-white/5">
          <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{STORE.name} store assurances</span>
          </div>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            100% genuine digital codes with instant automated delivery. Verified
            checkout exclusively via{" "}
            <strong className="text-pink-400">bKash</strong>. Need assistance?
            Contact our{" "}
            <a
              href={STORE.supportTelegramUrl || "/orders"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline"
            >
              24/7 Telegram concierge
            </a>
            .
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
