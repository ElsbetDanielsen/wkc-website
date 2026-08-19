import { lazy, Suspense } from "react"
import { useRoutes, useLocation } from "react-router-dom"

const Header = lazy(() => import("./components/Header/Header"))
const Nav = lazy(() => import("./components/Navigation/Nav"))
const Film = lazy(() => import("./components/Film/Film"))
const Wedding = lazy(() => import("./components/Wedding/Wedding"))
const Street = lazy(() => import("./components/Street/Street"))
const Animals = lazy(() => import("./components/Animals/Animals"))
const Contact = lazy(() => import("./components/Contact/Contact"))
const Socials = lazy(() => import("./components/SoMe/Socials"))
const HomePage = lazy(() => import("./pages/HomePage"))

function App() {
  const location = useLocation()
  const paths = ["/film", "/wedding", "/street", "/animals", "/contact"]
  const isHeader = paths.includes(location.pathname)
  const isNav = paths.includes(location.pathname)
  const isSocials = paths.includes(location.pathname)

  const routes = useRoutes([
    { path: "/", element: <HomePage /> },
    { path: "/film", element: <Film /> },
    { path: "/wedding", element: <Wedding /> },
    { path: "/street", element: <Street /> },
    { path: "/animals", element: <Animals /> },
    { path: "/contact", element: <Contact /> },
    { path: "*", element: <div>404 - Siden blev ikke fundet</div> },
  ])

  return (
    <Suspense fallback={<div className="loading">Loading...</div>}>
      {isHeader && <Header />}
      {isNav && <Nav />}
      <div>{routes}</div>
      {isSocials && <Socials />}
    </Suspense>
  )
}

export default App