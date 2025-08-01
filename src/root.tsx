import Auth from "./components/auth";
import Navbar from "./components/navbar";
import LandingPage from "./pages/landingPage";
const Root = () => {
  return (
    <>
      <Navbar />
      <Auth />
      <LandingPage />
    </>
  );
};

export default Root;
