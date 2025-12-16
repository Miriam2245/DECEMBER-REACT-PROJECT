import Header from "./components/TopBunner/topBunner.jsx";
import Navigation from "./components/Navigation/Navigation.jsx";
import LandingPage from "./components/LandingPage/LandingPage.jsx";
import "../styles/app.css";

function App() {
  return (
    <div className="app">
      <Header />
      <Navigation />
      <LandingPage />
    </div>
  );
}

export default App;
