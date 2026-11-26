import Button from "./Button"

function Hero() {
  return (
    <section className="flex flex-col-reverse items-center gap-10 py-10 text-center md:flex-row md:text-left">
      <div className="md:w-1/2">
        <h1 className="text-4xl font-bold text-navy md:text-5xl">
          Bring everyone together to build better products.
        </h1>
        <p className="mt-6 text-base text-gray-500">
          Manage makes it simple for software teams to plan day-to-day tasks while keeping the larger team goals in view.
        </p>
        <Button className="mt-8">Get Started</Button>
      </div>
      <img src="/images/illustration-intro.svg" alt="" className="w-full md:-mr-6 md:w-1/2" />
    </section>
  )
}

export default Hero
