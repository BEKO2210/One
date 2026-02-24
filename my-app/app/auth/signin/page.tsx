import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { signIn } from "next-auth/react";
import { Github, Chrome, Sparkles } from "lucide-react";

export default async function SignInPage() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500/10 via-background to-pink-500/10 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <CardTitle className="text-2xl">Welcome to NeuralForge</CardTitle>
          <CardDescription>
            Sign in to start creating with AI
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <form action={async () => {
            "use server";
            await signIn("github", { callbackUrl: "/dashboard" });
          }}>
            <Button type="submit" variant="outline" className="w-full">
              <Github className="mr-2 h-4 w-4" />
              Continue with GitHub
            </Button>
          </form>

          <form action={async () => {
            "use server";
            await signIn("google", { callbackUrl: "/dashboard" });
          }}>
            <Button type="submit" variant="outline" className="w-full">
              <Chrome className="mr-2 h-4 w-4" />
              Continue with Google
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            By signing in, you agree to our{" "}
            <a href="/terms" className="underline">Terms of Service</a>{" "}
            and{" "}
            <a href="/privacy" className="underline">Privacy Policy</a>.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
