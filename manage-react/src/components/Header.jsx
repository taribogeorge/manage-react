import { useState } from "react"
import Button from "./Button"

const navLinks = ["Pricing", "Product", "About Us", "Careers", "Community"]

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  function toggleMenu() {
    setIsOpen(!isOpen)
  }

  let iconSrc = "/images/icon-hamburger.svg"
  let buttonLabel = "Open menu"
  let mobilePanel = null

  if (isOpen === true) {
    iconSrc = "/images/icon-close.svg"
    buttonLabel = "Close menu"
    mobilePanel = (
      <div className="fixed inset-0 z-10 bg-black/50 px-6 pt-24 md:hidden">
        <nav className="rounded bg-white p-8 text-center font-bold text-navy">
          <ul className="space-y-6">
            {navLinks.map(function (link) {
              return (
                <li key={link}>
                  <a href="#" className="nav-link">{link}</a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    )
  }

  return (
    <>
      <header className="relative z-20 bg-white">
        <div className="page-wrap flex items-center justify-between py-6">
          <img src="/images/logo.svg" alt="Manage" />

          <nav className="hidden md:block">
            <ul className="flex gap-8 text-sm text-navy">
              {navLinks.map(function (link) {
                return (
                  <li key={link}>
                    <a href="#" className="nav-link">{link}</a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <Button className="hidden md:block">Get Started</Button>

          <button
            type="button"
            onClick={toggleMenu}
            aria-label={buttonLabel}
            aria-expanded={isOpen}
            className="hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:hidden"
          >
            <img src={iconSrc} alt="" />
          </button>
        </div>
      </header>
      {mobilePanel}
    </>
  )
}

export default Header
