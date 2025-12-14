// API Client for Sweet Shop
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

export interface User {
  id: number
  email: string
  username: string
  is_admin: boolean
}

export interface AuthResponse {
  access_token: string
  token_type: string
  user: User
}

export interface Sweet {
  id: number
  name: string
  category: string
  price: number
  quantity: number
  description?: string
  image_url?: string
}

class ApiClient {
  private token: string | null = null

  constructor() {
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("token")
    }
  }

  setToken(token: string | null) {
    this.token = token
    if (typeof window !== "undefined") {
      if (token) {
        localStorage.setItem("token", token)
      } else {
        localStorage.removeItem("token")
      }
    }
  }

  getToken() {
    return this.token
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    }

    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: "An error occurred" }))
      throw new Error(error.detail || "Request failed")
    }

    return response.json()
  }

  // Auth endpoints
  async register(email: string, username: string, password: string): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, username, password }),
    })
    this.setToken(response.access_token)
    return response
  }

  async login(username: string, password: string): Promise<AuthResponse> {
    const formData = new URLSearchParams()
    formData.append("username", username)
    formData.append("password", password)

    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: "Login failed" }))
      throw new Error(error.detail || "Login failed")
    }

    const data: AuthResponse = await response.json()
    this.setToken(data.access_token)
    return data
  }

  async getMe(): Promise<User> {
    return this.request<User>("/api/auth/me")
  }

  // Sweet endpoints
  async getSweets(): Promise<Sweet[]> {
    return this.request<Sweet[]>("/api/sweets")
  }

  async searchSweets(params: {
    name?: string
    category?: string
    min_price?: number
    max_price?: number
  }): Promise<Sweet[]> {
    const searchParams = new URLSearchParams()
    if (params.name) searchParams.append("name", params.name)
    if (params.category) searchParams.append("category", params.category)
    if (params.min_price !== undefined) searchParams.append("min_price", params.min_price.toString())
    if (params.max_price !== undefined) searchParams.append("max_price", params.max_price.toString())

    return this.request<Sweet[]>(`/api/sweets/search?${searchParams}`)
  }

  async createSweet(sweet: Omit<Sweet, "id">): Promise<Sweet> {
    return this.request<Sweet>("/api/sweets", {
      method: "POST",
      body: JSON.stringify(sweet),
    })
  }

  async updateSweet(id: number, sweet: Partial<Omit<Sweet, "id">>): Promise<Sweet> {
    return this.request<Sweet>(`/api/sweets/${id}`, {
      method: "PUT",
      body: JSON.stringify(sweet),
    })
  }

  async deleteSweet(id: number): Promise<void> {
    return this.request<void>(`/api/sweets/${id}`, {
      method: "DELETE",
    })
  }

  async purchaseSweet(id: number, quantity = 1): Promise<{ message: string; remaining_quantity: number }> {
    return this.request(`/api/sweets/${id}/purchase`, {
      method: "POST",
      body: JSON.stringify({ quantity }),
    })
  }

  async restockSweet(id: number, quantity: number): Promise<{ message: string; new_quantity: number }> {
    return this.request(`/api/sweets/${id}/restock`, {
      method: "POST",
      body: JSON.stringify({ quantity }),
    })
  }

  logout() {
    this.setToken(null)
  }
}

export const apiClient = new ApiClient()
