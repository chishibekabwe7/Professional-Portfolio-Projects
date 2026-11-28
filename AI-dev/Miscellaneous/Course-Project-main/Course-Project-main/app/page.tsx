import Hero from "./components/Hero"
import ValueProps from "./components/ValueProps"
import Services from "./components/Services"
import Stats from "./components/Stats"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <ValueProps />
      <Services />
      <Stats />
      <Footer />
    </div>
  )
}
