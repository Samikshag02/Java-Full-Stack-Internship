import Header from "./components/Header";
import Home from "./components/Home";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Header
        title="Student Profile Dashboard"
        subtitle="Day 10 - Introduction to React.js"
      />

      <Home />

      <Footer
        developer="Samiksha Vinod Gaikwad"
        institute="TechnoSignia"
        year={2026}
      />
    </>
  );
}

export default App;