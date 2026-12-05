import { useEffect } from 'react'
import { Routes, Route, BrowserRouter, useLocation } from 'react-router-dom'
import { Home, About, Terms, NotFound, CaseStudy } from './pages'
import { Nav } from './components'
import { SmoothScroll, useSmoothScroll } from './components/SmoothScroll'
import { findRoute } from './data/seo'

// The static HTML for each route already carries its metadata; this keeps the title and
// description in step when navigating between routes without a reload.
const RouteMeta = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    const { title, description } = findRoute(pathname)
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [pathname])
  return null
}

// Each new route starts at the top (Lenis keeps its own scroll position, so go through it)
const ScrollReset = () => {
  const { pathname } = useLocation()
  const { scrollTo } = useSmoothScroll()
  useEffect(() => {
    scrollTo('top', { immediate: true, force: true })
  }, [pathname, scrollTo])
  return null
}

const App = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <RouteMeta />
      <SmoothScroll>
        <ScrollReset />
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<About />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </SmoothScroll>
    </BrowserRouter>
  )
}

export default App
