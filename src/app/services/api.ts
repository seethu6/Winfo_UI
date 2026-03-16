const BASE_URL = "https://winfo-api.onrender.com/api";

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: { uuid: string; empname: string; empemail: string };
  };
}

export interface AgentItem {
  _id: string;
  name: string;
  category: string;
  status: "Knowledge" | "Live" | "Upcoming";
  tags: string[];
  description: string;
}

export interface AgentListResponse {
  success: boolean;
  total: number;
  data: AgentItem[];
}

export interface AgentListFilters {
  typeofAgent?: string;
  base?: string;
  search?: string;
}

// ── Auth ─────────────────────────────────────────────────────────────────────

export async function loginApi(
  empemail: string,
  password: string
): Promise<LoginResponse> {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ empemail, password }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Login failed");
  return json as LoginResponse;
}

// ── Agents ────────────────────────────────────────────────────────────────────

export async function fetchAgents(
  filters: AgentListFilters
): Promise<AgentListResponse> {
  const res = await fetch(`${BASE_URL}/agents/list`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(filters),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Failed to fetch agents");
  return json as AgentListResponse;
}

// ── Token helpers ─────────────────────────────────────────────────────────────

export const TOKEN_KEY = "winfo_token";

export function saveToken(token: string) {
  sessionStorage.setItem(TOKEN_KEY, token);
}

export function getToken(): string | null {
  return sessionStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  sessionStorage.removeItem(TOKEN_KEY);
}
