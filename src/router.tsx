import { createBrowserRouter, Navigate } from "react-router-dom"
import Layout from "@/components/Layout"
import ProtectedRoute from "@/components/ProtectedRoute"
import Dashboard from "@/pages/Dashboard"
import UserManagement from "@/pages/UserManagement"
import InfluencerDetail from "@/pages/InfluencerDetail"
import Influencers from "@/pages/Influencers"
import Projects from "@/pages/Projects"
import ProjectDetail from "@/pages/ProjectDetail"
import Campaigns from "@/pages/Campaigns"
import CampaignDetail from "@/pages/CampaignDetail"
import Login from "@/pages/Login"
import Register from "@/pages/Register"

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "users",
        element: (
          <ProtectedRoute requiredPermission="用户管理">
            <UserManagement />
          </ProtectedRoute>
        ),
      },
      {
        path: "influencers",
        element: (
          <ProtectedRoute requiredPermission="达人管理">
            <Influencers />
          </ProtectedRoute>
        ),
      },
      {
        path: "projects",
        element: (
          <ProtectedRoute requiredPermission="项目管理">
            <Projects />
          </ProtectedRoute>
        ),
      },
      {
        path: "projects/:id",
        element: (
          <ProtectedRoute requiredPermission="项目管理">
            <ProjectDetail />
          </ProtectedRoute>
        ),
      },
      {
        path: "campaigns",
        element: (
          <ProtectedRoute requiredPermission="活动管理">
            <Campaigns />
          </ProtectedRoute>
        ),
      },
      {
        path: "campaigns/:id",
        element: (
          <ProtectedRoute requiredPermission="活动管理">
            <CampaignDetail />
          </ProtectedRoute>
        ),
      },
      {
        path: "influencers/:id",
        element: (
          <ProtectedRoute requiredPermission="达人管理">
            <InfluencerDetail />
          </ProtectedRoute>
        ),
      },
    ],
  },
])