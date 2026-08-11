import './TextInput.css';

export default function TextInput({ label, error, className = '', id, ...props }) {
  return (
    <div className={`field ${className}`.trim()}>
      {label && (
        <label className="field__label" htmlFor={id}>
          {label}
        </label>
      )}
      <input
        id={id}
        className={`field__input${error ? ' field__input--error' : ''}`}
        {...props}
      />
      {error && (
        <span className="field__error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
