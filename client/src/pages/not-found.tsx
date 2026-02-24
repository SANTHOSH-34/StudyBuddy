import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="bg-destructive/10 p-5 rounded-full mb-6 ring-8 ring-destructive/5">
          <AlertCircle className="w-12 h-12 text-destructive" />
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight text-foreground">Page Not Found</h1>
        <p className="text-muted-foreground max-w-md mx-auto mb-10 text-lg">
          The page you're looking for doesn't exist or might have been moved.
        </p>
        <Link href="/" className="inline-flex items-center px-6 py-3 rounded-xl font-medium bg-primary text-primary-foreground hover:opacity-90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Return to Dashboard
        </Link>
      </div>
    </Layout>
  );
}
