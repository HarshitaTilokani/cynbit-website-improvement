// A radio or checkbox styled as a selectable card. The native input stays in the DOM
// so keyboard and screen-reader behaviour comes for free.
export default function Choice({ type, name, checked, onChange, title, description }) {
  return (
    <label className={`choice ${checked ? 'selected' : ''}`}>
      <input type={type} name={name} checked={checked} onChange={onChange} />
      <span className="choice-title">{title}</span>
      {description && <span className="choice-desc">{description}</span>}
    </label>
  );
}
