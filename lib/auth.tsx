import { useState, useEffect } from 'react'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  permissions: Permission[]
  phone?: string
  walletAddress?: string
  createdAt: string
  lastLogin: string
}

export type UserRole = 'collector' | 'processor' | 'lab_technician' | 'admin' | 'consumer'

export interface Permission {
  resource: string
  actions: string[]
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  collector: [
    { resource: 'batch', actions: ['create', 'read', 'update'] },
    { resource: 'collection', actions: ['create', 'read'] },
    { resource: 'location', actions: ['read', 'update'] }
  ],
  processor: [
    { resource: 'batch', actions: ['read', 'update'] },
    { resource: 'processing', actions: ['create', 'read', 'update'] },
    { resource: 'storage', actions: ['create', 'read', 'update'] }
  ],
  lab_technician: [
    { resource: 'batch', actions: ['read'] },
    { resource: 'lab_results', actions: ['create', 'read', 'update'] },
    { resource: 'quality', actions: ['read', 'update'] }
  ],
  admin: [
    { resource: '*', actions: ['*'] }
  ],
  consumer: [
    { resource: 'batch', actions: ['read'] },
    { resource: 'tracking', actions: ['read'] }
  ]
}

export class AuthService {
  private static instance: AuthService
  private authState: AuthState = {
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null
  }
  private listeners: Set<(state: AuthState) => void> = new Set()

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService()
    }
    return AuthService.instance
  }

  subscribe(listener: (state: AuthState) => void) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener(this.authState))
  }

  getState(): AuthState {
    return { ...this.authState }
  }

  async login(email: string, password: string): Promise<{ success: boolean; requires2FA?: boolean; tempToken?: string }> {
    this.authState.isLoading = true
    this.authState.error = null
    this.notifyListeners()

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Mock user data based on email
      const mockUser: User = {
        id: '1',
        email,
        name: email.split('@')[0],
        role: this.getRoleFromEmail(email),
        permissions: ROLE_PERMISSIONS[this.getRoleFromEmail(email)],
        phone: '+1234567890',
        walletAddress: '0x1234567890abcdef',
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString()
      }

      this.authState.user = mockUser
      this.authState.isAuthenticated = true
      this.authState.isLoading = false
      this.notifyListeners()

      return { success: true }
    } catch (error) {
      this.authState.error = 'Login failed'
      this.authState.isLoading = false
      this.notifyListeners()
      return { success: false }
    }
  }

  async register(userData: {
    email: string
    password: string
    name: string
    phone: string
    role: UserRole
  }): Promise<{ success: boolean; message?: string }> {
    this.authState.isLoading = true
    this.authState.error = null
    this.notifyListeners()

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Create new user
      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email,
        name: userData.name,
        role: userData.role,
        permissions: ROLE_PERMISSIONS[userData.role],
        phone: userData.phone,
        walletAddress: '0x' + Math.random().toString(16).substr(2, 40),
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString()
      }

      this.authState.user = newUser
      this.authState.isAuthenticated = true
      this.authState.isLoading = false
      this.notifyListeners()

      return { success: true, message: 'Registration successful' }
    } catch (error) {
      this.authState.error = 'Registration failed'
      this.authState.isLoading = false
      this.notifyListeners()
      return { success: false, message: 'Registration failed' }
    }
  }

  async connectWallet(): Promise<{ success: boolean; address?: string }> {
    if (typeof window === 'undefined' || !window.ethereum) {
      return { success: false }
    }

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      })

      const address = accounts[0]
      
      // Create user from wallet
      const walletUser: User = {
        id: address,
        email: `${address.slice(0, 8)}@wallet.com`,
        name: 'Wallet User',
        role: 'consumer',
        permissions: ROLE_PERMISSIONS.consumer,
        walletAddress: address,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString()
      }

      this.authState.user = walletUser
      this.authState.isAuthenticated = true
      this.notifyListeners()

      return { success: true, address }
    } catch (error) {
      this.authState.error = 'Wallet connection failed'
      this.notifyListeners()
      return { success: false }
    }
  }

  logout() {
    this.authState = {
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null
    }
    this.notifyListeners()
  }

  hasPermission(resource: string, action: string): boolean {
    if (!this.authState.user) return false

    const userPermissions = this.authState.user.permissions

    // Admin has all permissions
    if (userPermissions.some(p => p.resource === '*' && p.actions.includes('*'))) {
      return true
    }

    // Check specific permissions
    return userPermissions.some(permission => 
      (permission.resource === resource || permission.resource === '*') &&
      (permission.actions.includes(action) || permission.actions.includes('*'))
    )
  }

  canAccess(resource: string, action: string): boolean {
    return this.hasPermission(resource, action)
  }

  getCurrentUser(): User | null {
    return this.authState.user
  }

  isAuthenticated(): boolean {
    return this.authState.isAuthenticated
  }

  private getRoleFromEmail(email: string): UserRole {
    if (email.includes('admin')) return 'admin'
    if (email.includes('collector')) return 'collector'
    if (email.includes('processor')) return 'processor'
    if (email.includes('lab')) return 'lab_technician'
    return 'consumer'
  }
}

export const authService = AuthService.getInstance()

// React hook for auth
export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>(authService.getState())

  useEffect(() => {
    const unsubscribe = authService.subscribe(setAuthState)
    return unsubscribe
  }, [])

  return {
    ...authState,
    login: authService.login.bind(authService),
    register: authService.register.bind(authService),
    logout: authService.logout.bind(authService),
    connectWallet: authService.connectWallet.bind(authService),
    hasPermission: authService.hasPermission.bind(authService),
    canAccess: authService.canAccess.bind(authService)
  }
}

// Permission hook
export function usePermissions() {
  const { user } = useAuth()

  const canAccess = (resource: string, action: string) => {
    return authService.canAccess(resource, action)
  }

  const canCreate = (resource: string) => canAccess(resource, 'create')
  const canRead = (resource: string) => canAccess(resource, 'read')
  const canUpdate = (resource: string) => canAccess(resource, 'update')
  const canDelete = (resource: string) => canAccess(resource, 'delete')

  return {
    canAccess,
    canCreate,
    canRead,
    canUpdate,
    canDelete,
    userRole: user?.role,
    isAdmin: user?.role === 'admin'
  }
}

// Protected component wrapper
export function ProtectedRoute({ 
  children, 
  resource, 
  action, 
  fallback 
}: { 
  children: React.ReactNode
  resource: string
  action: string
  fallback?: React.ReactNode
}) {
  const { canAccess, isLoading } = useAuth()

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (!canAccess(resource, action)) {
    return fallback || <div>Access Denied</div>
  }

  return <>{children}</>
}
