function Button({ children, variant = 'primary', onClick }) {
  const className = `btn btn-${variant}`

  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button
