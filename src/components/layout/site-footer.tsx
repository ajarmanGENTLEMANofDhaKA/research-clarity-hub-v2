import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/brand/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-card/40">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">
            Read research faster. Upload a paper, get structured analysis, summaries, citations and
            grounded answers.
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <p className="font-semibold text-foreground">Product</p>
          <Link to="/features" className="block text-muted-foreground hover:text-foreground">
            Features
          </Link>
          <Link to="/pricing" className="block text-muted-foreground hover:text-foreground">
            Pricing
          </Link>
          <Link to="/dashboard" className="block text-muted-foreground hover:text-foreground">
            Workspace
          </Link>
        </div>

        <div className="space-y-3 text-sm">
          <p className="font-semibold text-foreground">Company</p>
          <Link to="/about" className="block text-muted-foreground hover:text-foreground">
            About
          </Link>
          <Link to="/contact" className="block text-muted-foreground hover:text-foreground">
            Contact
          </Link>
        </div>

        <div className="space-y-3 text-sm">
          <p className="font-semibold text-foreground">Get started</p>
          <Link to="/auth" className="block text-muted-foreground hover:text-foreground">
            Create an account
          </Link>
          <Link to="/auth" className="block text-muted-foreground hover:text-foreground">
            Sign in
          </Link>
        </div>
      </div>

      <div className="border-t border-border/70 px-5 py-6">
        <p className="mx-auto max-w-7xl text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} AI Research Paper Assistant. Answers are generated from
          your uploaded papers only.
        </p>
      </div>
    </footer>
  );
}
