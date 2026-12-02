import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProjectList } from './components/ProjectList'

export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Hero />
        <About />
        <ProjectList />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
