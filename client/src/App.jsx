import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import About from "./pages/About.jsx";
import Blog from "./pages/Blog.jsx";
import Contact from "./pages/Contact.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";
import Courses from "./pages/Courses.jsx";
import Home from "./pages/Home.jsx";
import LearningExperience from "./pages/LearningExperience.jsx";
import NotFound from "./pages/NotFound.jsx";
import StudentWork from "./pages/StudentWork.jsx";
import Workshop from "./pages/Workshop.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="courses" element={<Courses />} />
        <Route path="courses/:slug" element={<CourseDetail />} />
        <Route path="student-work" element={<StudentWork />} />
        <Route path="learning-experience" element={<LearningExperience />} />
        <Route path="about" element={<About />} />
        <Route path="blog" element={<Blog />} />
        <Route path="contact" element={<Contact />} />
        <Route path="workshop" element={<Workshop />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
