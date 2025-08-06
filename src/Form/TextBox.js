export default function TextBox({ onChange, name, value }) {
  return (
    <input
      type="text"
      name={name}
      placeholder="firstName"
      value={value}
      onChange={onChange}
    />
  );
}
