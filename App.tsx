import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ScrollToTop from "./components/ScrollToTop";
import CoursePage from "./pages/CoursePage";
import CoursesIndexPage from "./pages/CoursesIndexPage";
import JobsPage from "./pages/JobsPage";
import NotFoundPage from "./pages/NotFoundPage";

/**
 * Every page is a real URL, which is what lets Google index each course separately:
 *   /                         all openings
 *   /courses                  the 7 course pages
 *   /courses/:slug            one course page
 */
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<JobsPage />} />
          <Route path="/courses" element={<CoursesIndexPage />} />
          <Route path="/courses/:slug" element={<CoursePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
