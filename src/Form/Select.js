export default function Select({ name, onChange, options, value }) {
  return (
    <select value={value} name={name} onChange={onChange}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.text}
        </option>
      ))}
    </select>
  );
}
