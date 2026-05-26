import { Navigate, Route, Routes } from "react-router-dom";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Layout from "./components/layout/Layout";
import Login from "./pages/Login";
import Signin from "./pages/Signin";
import Landing from "./pages/Landing";
import PageNotFound from "./pages/PageNotFound";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import RequireAuth from "./auth/RequireAuth";
import CategoryPosts from "./components/CategoryPosts";
import SingleBlogPost from "./pages/SingleBlogPost";
import AuthLayout from "./components/layout/AuthLayout";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route element={<AuthLayout />}>
          <Route path="signin" element={<Signin />} />
          <Route path="login" element={<Login />} />
        </Route>

        <Route element={<RequireAuth />}>
          <Route element={<Layout />}>
            <Route path="home" element={<Home />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route
              path="home/category/:categoryPosts"
              element={<CategoryPosts />}
            />
            <Route path="home/post/:id" element={<SingleBlogPost />} />
          </Route>
        </Route>

        <Route path="notfound" element={<PageNotFound />} />
        <Route path="*" element={<Navigate to="notfound" />} />
      </Routes>
      <ReactQueryDevtools initialIsOpen={false} />
    </>
  );
}

export default App;
