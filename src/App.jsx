import {
  About,
  Contact,
  Footer,
  Header,
  Hero,
  News,
  Services,
  Training,
} from './sections'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Training />
        <About />
        <News />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
