import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "../Components/header";
import Footer from "../Components/footer";
import CardsContainer from "../Components/CardsContainer";
import SettingsPage from "../Components/SettingsPage";
import ThreeDotMenu from "../Components/threeDotMenu";
import QrScanner from "../Services/qrScanner";
import { DataProvider } from "../Context/cardData";
import EnterManually from "../Components/enterManually";
import {Toaster } from "react-hot-toast";
const ProjectRouting = () => {
  return (
    <DataProvider>
      <Toaster />
      <Router>
        <div className="h-screen bg-red-600">
          <Header />
          <Routes>
            <Route path="/" element={<CardsContainer />}>
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/options" element={<ThreeDotMenu />} />
              <Route path="/scanner" element={<QrScanner />} />
              <Route path="/enter-manually" element={<EnterManually />} />
            </Route>
          </Routes>
          <Footer />
        </div>
      </Router>
    </DataProvider>
  );
};
export default ProjectRouting;
