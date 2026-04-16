function Input({ label, type = 'text', placeholder, required = false, defaultValue = '' }) {
  return (
    <fieldset className="input-group">
      <legend className="input-label">
        {label}{required && <span className="required">*</span>}
      </legend>
      <input
        type={type}
        className="input-field"
        placeholder={placeholder}
        defaultValue={defaultValue}
      />
    </fieldset>
  )
}

export default Input
