export default function RarioButtons({
  name,
  radio,
  onChange,
  radioButtonOptions,
}) {
  return (
    <>
      {radioButtonOptions.map((option) => (
        <label>
          <input
            key={option.value}
            type="radio"
            name={name}
            value={option.value}
            checked={radio === option.value}
            onChange={onChange}
          />
          {option.text}
        </label>
      ))}
    </>
  );
}
