import { Route, Routes } from "react-router-dom"
import Header from "./components/header/header"
import { routes } from "./router/routes";
import Footer from "./components/footer/footer";
import PageLoader from "./components/loader/PageLoader";

function App() {

  return (
    <>
    <PageLoader />
    <div>
      <Header />
      <main className="w-full">
        <Routes >
          {routes.map((item) => (
            <Route key={item.id} path={item.path} element={item.element} />
          ))}
        </Routes>
      </main>
      <Footer />
    </div>
    </>
  )
}

export default App