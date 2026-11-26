import { useState } from "react"

// Shrinks the chosen photo to a small square so it fits in localStorage.
function resizePhoto(file) {
  return new Promise(function (resolve) {
    const reader = new FileReader()

    reader.onload = function () {
      const picture = new Image()

      picture.onload = function () {
        const size = 128
        const canvas = document.createElement("canvas")
        canvas.width = size
        canvas.height = size

        const context = canvas.getContext("2d")
        const side = Math.min(picture.width, picture.height)
        const startX = (picture.width - side) / 2
        const startY = (picture.height - side) / 2

        context.drawImage(picture, startX, startY, side, side, 0, 0, size, size)
        resolve(canvas.toDataURL("image/jpeg", 0.8))
      }

      picture.src = reader.result
    }

    reader.readAsDataURL(file)
  })
}

function TestimonialForm(props) {
  const [name, setName] = useState("")
  const [quote, setQuote] = useState("")
  const [photo, setPhoto] = useState("")
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState("")

  function handleFile(event) {
    const file = event.target.files[0]

    if (!file) {
      setPhoto("")
      return
    }

    if (file.type.startsWith("image/") === false) {
      setPhoto("")
      setErrors({ photo: "Please choose an image file" })
      return
    }

    resizePhoto(file).then(function (smallPhoto) {
      setPhoto(smallPhoto)
      setErrors({})
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    setMessage("")

    const newErrors = {}

    if (name.trim() === "") {
      newErrors.name = "Please enter your name"
    }

    if (quote.trim() === "") {
      newErrors.quote = "Please write your testimonial"
    }

    if (photo === "") {
      newErrors.photo = "Please add a photo"
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    props.onAdd({
      id: Date.now(),
      name: name.trim(),
      quote: quote.trim(),
      image: photo,
    })

    setName("")
    setQuote("")
    setPhoto("")
    event.target.reset()
    setMessage("Thank you. Your testimonial was added.")
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto mt-16 max-w-xl space-y-4 text-left">
      <h3 className="text-center text-2xl font-bold text-navy">Add your testimonial</h3>

      <div>
        <label htmlFor="t-name" className="mb-1 block text-sm font-bold text-navy">Name</label>
        <input id="t-name" type="text" value={name} onChange={function (e) { setName(e.target.value) }} className="field" />
        <p className="error-text" role="alert">{errors.name}</p>
      </div>

      <div>
        <label htmlFor="t-quote" className="mb-1 block text-sm font-bold text-navy">Testimonial</label>
        <textarea id="t-quote" rows="4" value={quote} onChange={function (e) { setQuote(e.target.value) }} className="field rounded-3xl" />
        <p className="error-text" role="alert">{errors.quote}</p>
      </div>

      <div>
        <label htmlFor="t-photo" className="mb-1 block text-sm font-bold text-navy">Photo</label>
        <input id="t-photo" type="file" accept="image/*" onChange={handleFile} className="field" />
        <p className="error-text" role="alert">{errors.photo}</p>
      </div>

      <div className="text-center">
        <button type="submit" className="btn-primary">Add testimonial</button>
        <p className="mt-3 text-sm font-bold text-navy" role="status">{message}</p>
      </div>
    </form>
  )
}

export default TestimonialForm
