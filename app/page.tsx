import HomeComponent from "../components/sections/Home"
import ImageComponent from "../components/sections/Image"
import ServiceComponent from "../components/sections/Services"
import TimelineComponent from "../components/sections/Timeline"
import ProjectComponent from "../components/sections/Projects"
import ContactComponent from "../components/sections/Contact"
import NavbarComponent from "../components/layouts/Navbar"
import FooterComponent from "../components/layouts/Footer"

export default function Page() {
  return (
    <>
      <NavbarComponent />

      <main>
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

          {/* Hero Section (target of the "About" nav link) */}
          <section
            id="about"
            aria-labelledby="hero-heading"
            className="grid items-center gap-12 py-12 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-2 lg:gap-16 lg:py-20"
          >

            <HomeComponent />

            <ImageComponent />

          </section>


          {/* Other Sections */}
          <ServiceComponent />

          <TimelineComponent />

          <ProjectComponent />

          <ContactComponent />

        </div>
      </main>

      <FooterComponent />
    </>
  )
}