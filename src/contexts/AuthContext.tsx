import { createContext, useContext, useState, useEffect, ReactNode } from "react"

interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: "超级管理员" | "管理员" | "销售" | "BD" | "客户"
  team: string
  permissions: string[]
}

interface RegisterData {
  name: string
  email: string
  password: string
  role: string
  team?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => void
  isLoading: boolean
  isAuthenticated: boolean
  usePermission: (permission: string) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// 模拟用户数据
const mockUsers: User[] = [
  {
    id: "1",
    name: "系统管理员",
    email: "admin@inly.com",
    avatar: "",
    role: "超级管理员",
    team: "管理层",
    permissions: ["用户管理", "角色管理", "系统设置", "数据导出", "项目管理", "达人管理", "活动管理", "数据分析"]
  },
  {
    id: "2",
    name: "张经理",
    email: "manager@inly.com",
    avatar: "",
    role: "管理员",
    team: "管理层",
    permissions: ["用户管理", "项目管理", "达人管理", "活动管理", "数据分析"]
  },
  {
    id: "3",
    name: "李销售",
    email: "sales@inly.com",
    avatar: "",
    role: "销售",
    team: "销售组",
    permissions: ["项目管理", "客户管理", "数据查看"]
  }
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // 检查本地存储中的用户信息
  useEffect(() => {
    const savedUser = localStorage.getItem("inly_user")
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        console.error("解析用户信息失败:", error)
        localStorage.removeItem("inly_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    
    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // 查找用户
      const foundUser = mockUsers.find(u => u.email === email)
      
      if (!foundUser) {
        throw new Error("用户不存在")
      }
      
      // 简单的密码验证（实际应用中应该使用安全的验证方式）
      if (password !== "admin123" && password !== "123456") {
        throw new Error("密码错误")
      }
      
      // 登录成功
      setUser(foundUser)
      localStorage.setItem("inly_user", JSON.stringify(foundUser))
      
    } catch (error) {
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (data: RegisterData) => {
    setIsLoading(true)
    try {
      // 模拟注册请求
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // 创建新用户数据
      const userData: User = {
        id: Date.now().toString(),
        name: data.name,
        email: data.email,
        role: data.role as "超级管理员" | "管理员" | "销售" | "BD" | "客户",
        team: data.team || "默认团队",
        permissions: data.role === "超级管理员" 
          ? ["用户管理", "角色管理", "系统设置", "数据导出", "项目管理", "达人管理", "活动管理", "数据分析"]
          : ["项目管理", "数据查看"]
      }
      
      setUser(userData)
      localStorage.setItem("inly_user", JSON.stringify(userData))
    } catch (error) {
      throw new Error("注册失败")
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("inly_user")
  }

  const usePermission = (permission: string) => {
    if (!user) return false
    return user.permissions.includes(permission)
  }

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    isLoading,
    isAuthenticated: !!user,
    usePermission
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

// 权限检查钩子
export function usePermission() {
  const { user } = useAuth()
  
  const hasPermission = (permission: string) => {
    if (!user) return false
    return user.permissions.includes(permission)
  }
  
  const hasRole = (role: string) => {
    if (!user) return false
    return user.role === role
  }
  
  const hasAnyRole = (roles: string[]) => {
    if (!user) return false
    return roles.includes(user.role)
  }
  
  return {
    hasPermission,
    hasRole,
    hasAnyRole,
    user
  }
}