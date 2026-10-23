import { postJSON } from "@/services/utils";

export async function loginApi(email: string, password: string) {
  return await postJSON("/auth/login", { email, password });
}

