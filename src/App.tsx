import { useState } from 'react'
import { Loader } from './components/Loader'
import { Cursor } from './components/Cursor'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Manifesto } from './components/Manifesto'
import { Collection } from './components/Collection'
import { Categories } from './components/Categories'
import { Process } from './components/Process'
import { Stats } from './components/Stats'
import { Testimonials } from './components/Testimonials'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { useSmoothScroll } from './hooks/useSmoothScroll'

function App() {
  const [loaded, setLoaded] = useState(false)
  useSmoothScroll()
  return (
    <>
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Collection />
        <Categories />
        <Process />
        <Stats />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
