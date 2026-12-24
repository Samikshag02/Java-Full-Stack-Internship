import { useEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import LoadingState from "./components/LoadingState";

import Home from "./pages/Home";
import DestinationDetails from "./pages/DestinationDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// Lazy loading of page components

const Destinations = lazy(() =>
  import("./pages/Destinations")
);

const Packages = lazy(() =>
  import("./pages/Packages")
);

const Favorites = lazy(() =>
  import("./pages/Favorites")
);

function App() {

  const { pathname, search } = useLocation();

  // Scroll to top when navigation changes

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  return (
    <>

      <Header />

      <main>

        <Suspense fallback={<LoadingState />}>

          <Routes>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/destinations"
              element={<Destinations />}
            />

            <Route
              path="/destinations/:id"
              element={<DestinationDetails />}
            />

            <Route
              path="/packages"
              element={<Packages />}
            />

            <Route
              path="/favorites"
              element={<Favorites />}
            />

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

            <Route
              path="*"
              element={<NotFound />}
            />

          </Routes>

        </Suspense>

      </main>

      <Footer />

    </>
  );
}

export default App;