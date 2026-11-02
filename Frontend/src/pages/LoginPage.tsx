import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { postJSON, storeJWTToken } from "@/services/utils";

interface LoginResponse {
  status: "new_user" | "logged_in";
  token?: string;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const result = await postJSON<LoginResponse>("/auth/login", {
        email,
        password,
      });

      if (result.status === "new_user") {
        navigate("/register-form");
        return;
      }

      if (result.status === "logged_in") {
        if (result.token) {
          storeJWTToken(result.token);
        }
        navigate("/");
        return;
      }

      setError("Unexpected response");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center px-6">
          <Link to="/" className="text-lg font-semibold hover:text-primary">
            Events
          </Link>
        </div>
      </header>

      <main className="flex flex-1 flex-col md:flex-row">
        <section className="hidden md:flex md:w-1/2">
          <img
            src="https://placehold.co/1200x1200"
            alt="Events placeholder"
            className="h-full w-full object-cover"
          />
        </section>

        <section className="flex w-full items-center justify-center p-8 md:w-1/2">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Sign In</CardTitle>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>

                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>

                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {error && <p className="text-sm text-destructive">{error}</p>}

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Signing In..." : "Submit"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
