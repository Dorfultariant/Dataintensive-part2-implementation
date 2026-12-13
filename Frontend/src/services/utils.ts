/* Due to similarities straight copy from Cloud Service project work -> less likely to make a mistake (again) */
export type APIErrorPayload = {
  error?: string;
  message?: string;
};

// Easier to be consistent with the token name, no other point really
export function storeJWTToken(token: string) {
  localStorage.setItem("jwt", token);
}

export function getStoredJWTToken() {
  return localStorage.getItem("jwt");
}

export function clearJWTToken() {
  localStorage.removeItem("jwt");
}

export function isAuthenticated(): boolean {
  return !!getStoredJWTToken();
}

export function getJWTEmail(): string | null {
  const token = getStoredJWTToken();
  if (!token) return null;
  try {
    const payload = JSON.parse(
      atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")),
    );
    return payload.email ?? null;
  } catch {
    return null;
  }
}

// GET method helper
export async function getJSON<T>(path: string): Promise<T> {
  // For the localhost setup, just use the localhost:3001 for the VITE API URL
  return requestJSON<T>(`${import.meta.env.VITE_API_URL}/api${path}`, {
    method: "GET",
  });
}

// POST method helper
export async function postJSON<T>(path: string, body: unknown): Promise<T> {
  // For the localhost setup, just use the localhost:3001 for the VITE API URL
  return requestJSON(`${import.meta.env.VITE_API_URL}/api${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
}

export async function patchJSON<T>(path: string, body: unknown): Promise<T> {
  const token = getStoredJWTToken();
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api${path}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

// DELETE method helper
export async function deleteJSON<T>(path: string, body: unknown): Promise<T> {
  // For the localhost setup, just use the localhost:3001 for the VITE API URL
  return requestJSON(`${import.meta.env.VITE_API_URL}/api${path}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
}

// Internal wrapper to add the session token for post request if it exists and handle generic errors
// 	thats the idea at least.
async function requestJSON<T>(path: string, init: RequestInit): Promise<T> {
  // Form the headers for a request with the session token for authenticated routes:
  const headers = new Headers(init.headers);
  const token = getStoredJWTToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  const response = await fetch(`${path}`, {
    ...init,
    headers,
  });
  // If the token is expired, clear from local.
  if (response.status === 401) {
    clearJWTToken();
    throw new Error("Authentication required");
  }
  // Since we have theoretically the error msg in case of failure during fetch / api call,
  //   we can and should check its existence and hopefully somewhere show it to user.
  const data = (await response.json().catch(() => null)) as
    | T
    | APIErrorPayload
    | null;
  if (!response.ok) {
    const error =
      (data as APIErrorPayload)?.error ??
      (data as APIErrorPayload)?.message ??
      `Request failed with status: ${response.status}`;
    throw new Error(error);
  }

  if (!data && response.status !== 204) {
    throw new Error("No data received.");
  }
  return data as T;
}
