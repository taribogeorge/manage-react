function Button(props) {
  let extraClasses = ""

  if (props.className) {
    extraClasses = " " + props.className
  }

  return (
    <a href="#" className={"btn-primary" + extraClasses}>
      {props.children}
    </a>
  )
}

export default Button
