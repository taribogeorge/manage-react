import Header from "./components/Header"
import Hero from "./components/Hero"
import Features from "./components/Features"
import Testimonials from "./components/Testimonials"
import Banner from "./components/Banner"
import Footer from "./components/Footer"

function App() {
  return (
    <>
      <Header />
      <main className="page-wrap">
        <Hero />
        <Features />
        <Testimonials />
      </main>
      <Banner />
      <Footer />
    </>
  )
}

export default App
