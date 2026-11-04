import { loginApi } from "@/api/authApi";
import {
  storeJWTToken,
  clearJWTToken,
  isAuthenticated,
  getStoredJWTToken,
} from "@/services/utils";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  async function login(email: string, password: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await loginApi(email, password);
      if (!res.authenticated) {
        throw new Error("Authentication failed.");
      }
      // Store token for both flows
      storeJWTToken(res.token);
      if (!res.hasProfile) {
        navigate("/register-form");
        return;
      }
      navigate("/");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return {
    login,
    loading,
    error,
  };
}

export function useAuth() {
  const navigate = useNavigate();

  function logout() {
    clearJWTToken();
    navigate("/");
  }

  return {
    token: getStoredJWTToken(),
    isAuthenticated: isAuthenticated(),
    logout,
  };
}
