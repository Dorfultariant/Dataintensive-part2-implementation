import { postJSON } from "@/services/utils";
import type { LoginResponse } from "@/types/models";

export async function loginApi(
  email: string,
  password: string,
): Promise<LoginResponse> {
  return await postJSON("/user/login", { email, password });
}
