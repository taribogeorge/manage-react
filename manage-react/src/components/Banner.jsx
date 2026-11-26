import Button from "./Button"

function Banner() {
  return (
    <section className="mt-20 bg-orange bg-cover bg-center bg-[url(/images/bg-simplify-section-mobile.svg)] md:bg-[url(/images/bg-simplify-section-desktop.svg)]">
      <div className="page-wrap flex flex-col items-center gap-8 py-16 text-center md:flex-row md:justify-between md:text-left">
        <h2 className="text-4xl font-medium text-white md:max-w-md">
          Simplify how your team works today.
        </h2>
        <Button className="bg-white text-orange hover:bg-peach">Get Started</Button>
      </div>
    </section>
  )
}

export default Banner
