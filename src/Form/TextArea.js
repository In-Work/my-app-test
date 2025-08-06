export default function TextArea({ name, value, onChange }) {
  return <textarea name={name} value={value} onChange={onChange} />;
}
