import Admin from "@/view/admin/admin.vue";
import Category from "@/view/admin/category/category.vue";
import CreateCategory from "@/view/admin/category/create-category.vue";
import EditCategory from "@/view/admin/category/edit-category.vue";
import Report from "@/view/admin/report/report.vue";
import CreateUser from "@/view/admin/user/create-user.vue";
import EditUser from "@/view/admin/user/edit-user.vue";
import ManageUser from "@/view/admin/user/manage-user.vue";
import Login from "@/view/auth/login.vue";
import Register from "@/view/auth/register.vue";
import Dashboard from "@/view/dashboard.vue";
import Index from "@/view/index.vue";
import CreatePosts from "@/view/post/create-posts.vue";
import DetailPost from "@/view/post/detail-post.vue";
import EditProfile from "@/view/profile/edit-profile.vue";
import Profile from "@/view/profile/profile.vue";
import path from "node:path";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
    {
        path: "/",
        name: Index,
        component: Index
    },

    {
        path:"/login",
        name: "Login",
        component: Login
    },

    {
        path: "/register",
        name: "register",
        component: Register
    },

    {
        path: "/dashboard",
        name: "Dashboard",
        component: Dashboard
    },

    //Profile Page
    {
        path: "/profile",
        name: "Profile",
        component: Profile
    },

    {
        path: "/edit-profile",
        name: "EditProfile",
        component: EditProfile
    },

    //Post Pages
    {
        path: "/create-posts",
        name: "CreatePosts",
        component: CreatePosts
    },

    {
        path: "/detail-posts/:slug",
        name: "DetailPosts",
        component: DetailPost
    },

    //Admin Panel
    {
        path: "/admin",
        name: "Admin",
        component: Admin
    },

    //Manage Category
    {
        path: "/category",
        name: "Category",
        component: Category
    },
    {
        path: "/create-category",
        name: "CreateCategory",
        component: CreateCategory
    },
    {
        path: "/edit-category/:id",
        name: "EditCategory",
        component: EditCategory
    },

    //Manage User
    {
        path: "/manage-user",
        name: "ManageUser",
        component: ManageUser
    },
    {
        path: "/create-user",
        name: "CreateUser",
        component: CreateUser
    },
    {
        path: "/edit-user/:id",
        name: "EditUser",
        component: EditUser
    },

    //Report Page
    {
        path: "/report-unhandled",
        name: "ReportUnhandled",
        component: Report
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes
  });
  
  export default router;