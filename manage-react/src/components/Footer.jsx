import { useState } from "react"

const footerLinks = ["Home", "Pricing", "Products", "About Us", "Careers", "Community", "Privacy Policy"]

const socials = [
  { name: "Facebook", icon: "/images/icon-facebook.svg" },
  { name: "YouTube", icon: "/images/icon-youtube.svg" },
  { name: "Twitter", icon: "/images/icon-twitter.svg" },
  { name: "Pinterest", icon: "/images/icon-pinterest.svg" },
  { name: "Instagram", icon: "/images/icon-instagram.svg" },
]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Footer() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")

  function handleSubmit(event) {
    event.preventDefault()

    const cleanEmail = email.trim()

    if (cleanEmail === "") {
      setError("Please enter your email address")
    } else if (emailPattern.test(cleanEmail) === false) {
      setError("Please enter a valid email address")
    } else {
      setError("")
      setEmail("")
    }
  }

  return (
    <footer className="bg-night text-white">
      <div className="page-wrap flex flex-col items-center gap-10 py-12 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col items-center gap-8 md:items-start">
          <img src="/images/logo.svg" alt="Manage" className="brightness-0 invert" />
          <ul className="flex gap-4">
            {socials.map(function (social) {
              return (
                <li key={social.name}>
                  <a href="#" className="icon-link">
                    <img src={social.icon} alt={social.name} />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <nav className="grid grid-flow-col grid-rows-4 gap-x-16 gap-y-3 text-center text-sm md:text-left">
          {footerLinks.map(function (link) {
            return (
              <a key={link} href="#" className="footer-link">{link}</a>
            )
          })}
        </nav>

        <div className="text-center md:text-right">
          <form onSubmit={handleSubmit} noValidate className="flex gap-3">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={function (e) { setEmail(e.target.value) }}
              placeholder="Updates in your inbox…"
              className="field"
            />
            <button type="submit" className="btn-primary">Go</button>
          </form>
          <p className="error-text text-left" role="alert">{error}</p>
          <p className="mt-8 text-sm text-gray-500">Copyright 2020. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
