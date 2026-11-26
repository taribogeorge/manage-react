import { useRef, useState } from "react"
import defaultTestimonials from "../data/testimonials"
import Button from "./Button"
import TestimonialForm from "./TestimonialForm"

const STORAGE_KEY = "manage-testimonials"

function loadSaved() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved === null) {
      return []
    }

    return JSON.parse(saved)
  } catch (error) {
    return []
  }
}

function Testimonials() {
  const [savedList, setSavedList] = useState(loadSaved)
  const [activeIndex, setActiveIndex] = useState(0)
  const sliderRef = useRef(null)

  const allTestimonials = defaultTestimonials.concat(savedList)

  function getStep() {
    const slider = sliderRef.current

    if (slider.children.length < 2) {
      return slider.clientWidth
    }

    return slider.children[1].offsetLeft - slider.children[0].offsetLeft
  }

  function handleScroll() {
    const slider = sliderRef.current
    setActiveIndex(Math.round(slider.scrollLeft / getStep()))
  }

  function goTo(index) {
    sliderRef.current.scrollTo({ left: index * getStep(), behavior: "smooth" })
  }

  function addTestimonial(newItem) {
    const updated = savedList.concat([newItem])
    setSavedList(updated)

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    } catch (error) {
      console.error("Could not save the testimonial", error)
    }
  }

  return (
    <section className="py-16">
      <h2 className="text-center text-3xl font-bold text-navy">What they’ve said</h2>

      <div
        ref={sliderRef}
        onScroll={handleScroll}
        className="relative mt-16 flex snap-x snap-mandatory gap-8 overflow-x-auto pt-10"
      >
        {allTestimonials.map(function (item) {
          return (
            <article key={item.id} className="w-full shrink-0 snap-start bg-gray-50 px-6 pb-8 text-center md:w-1/3">
              <img src={item.image} alt="" className="mx-auto -mt-8 h-16 w-16 rounded-full object-cover" />
              <h3 className="mt-4 font-bold text-navy">{item.name}</h3>
              <p className="mt-4 text-base text-gray-500">{item.quote}</p>
            </article>
          )
        })}
      </div>

      <div className="mt-8 flex justify-center gap-3">
        {allTestimonials.map(function (item, index) {
          let dotColor = ""

          if (index === activeIndex) {
            dotColor = "bg-orange"
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={function () { goTo(index) }}
              aria-label={"Show testimonial " + (index + 1)}
              className={"dot " + dotColor}
            ></button>
          )
        })}
      </div>

      <div className="mt-10 text-center">
        <Button>Get Started</Button>
      </div>

      <TestimonialForm onAdd={addTestimonial} />
    </section>
  )
}

export default Testimonials
