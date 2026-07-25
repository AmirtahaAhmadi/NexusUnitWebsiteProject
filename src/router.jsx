import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import CoursesPageMain from "./Pages/CoursesPageMain";
import AuthLayout from "./pages/AuthLayout";
import MainPage from "./Pages/MainPage";
import CourseDetail from "./pages/ProductDetail";
import BlogsLayout from "./Pages/BlogsLayout";
import BlogDetails from "./Components/BlogComponent/BlogDetailComponent/BlogDetailss";
import DashboardLayout from "./Pages/DashboardLayout";
import OverViewTab from "./Components/DashboardComponents/InfoComponents/OverviewTab";
import ProfileInfoTab from "./Components/DashboardComponents/InfoComponents/ProfileInfoTab";
import MyCoursesTab from "./Components/DashboardComponents/InfoComponents/MyCoursesTab";
import MyReservedCoursesTab from "./Components/DashboardComponents/InfoComponents/MyReservedCoursesTab";
import FavoritesTab from "./Components/DashboardComponents/InfoComponents/FavoritesTab";
import CommentsTab from "./Components/DashboardComponents/InfoComponents/CommentsTab";
import PaymentsTab from "./Components/DashboardComponents/InfoComponents/PaymentsTab";
import SecuritySettingsTab from "./Components/DashboardComponents/InfoComponents/SecuritySettingsTab";
import NotFoundPage from "./Pages/NotFoundPage";
import TeacherPage from "./pages/TeacherPage";
import ContactUs from "./pages/ContactUs ";
import TeacherDetail from "./pages/TeacherDetail";
import AcceptCourse from "./Components/DashboardComponents/InfoComponents/AcceptCourse";
import PaymentCallBack from "./Pages/PaymentCallBack";
import TicketTab from "./Components/DashboardComponents/InfoComponents/TicketTab";
import Sessions from "./Components/DashboardComponents/MycoursesTab/Sessions";
import SendHomeWork from "./Components/DashboardComponents/MycoursesTab/SendHomeWork";
import CourseComparison from "./pages/CourseComparison";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <MainPage /> },
      { path: "/auth", element: <AuthLayout /> },
      { path: "/auth/:code", element: <AuthLayout /> },
      { path: "/Auth/:code", element: <AuthLayout /> },
      { path: "/courses", element: <CoursesPageMain /> },
      { path: "/courseDetails/:id", element: <CourseDetail /> },
      { path: "/blog", element: <BlogsLayout /> },
      { path: "/blogDetail/:id", element: <BlogDetails /> },
      { path: "/teacher", element: <TeacherPage /> },
      { path: "/ContactUs", element: <ContactUs /> },
      { path: "/CourseComparison", element: <CourseComparison /> },
      { path: "/teacherDetail/:id", element: <TeacherDetail /> },
      {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
          { index: true, element: <OverViewTab /> },
          { path: "profile-info", element: <ProfileInfoTab /> },
          { path: "courses", element: <MyCoursesTab /> },
          { path: "reserved-courses", element: <MyReservedCoursesTab /> },
          { path: "favorites", element: <FavoritesTab /> },
          { path: "comments", element: <CommentsTab /> },
          { path: "payments", element: <PaymentsTab /> },
          { path: "security-settings", element: <SecuritySettingsTab /> },
          { path: "ticket", element: <TicketTab /> },
          { path: "accept-courses", element: <AcceptCourse /> },
        ],
      },
      { path: "/step1/callback/:reserveId", element: <PaymentCallBack /> },
      { path: "*", element: <NotFoundPage /> },
        { path: "session/:groupId", element: <Sessions /> },
        { path: ":id/SendhomeWork", element: <SendHomeWork /> },
    ],
  },
]);

export default router;
