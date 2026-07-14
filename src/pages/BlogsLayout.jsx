import BlogCourse from "../components/BlogComponent/BlogCourse";
import Navbar from "../components/Navbar";
import Footer from "../Components/Footer/Footer";
import Slid from "../components/BlogComponent/Slid";
const BlogsLayout = () => {

  return (
    <>
      <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">
        <Navbar />
      </div>
      <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">
        <Slid />
      </div>
      <BlogCourse />
      <div className="overflow-hidden">
        <Footer />
      </div>
    </>
  );
};

export default BlogsLayout;
