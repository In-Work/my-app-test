const Item = ({ id, name, cb }) => {
  return (
    <div key={id}>
      <span> {name} </span>
      <button
        onClick={() => {
          cb(id);
        }}
        style={{ color: "red" }}
      >
        x
      </button>
    </div>
  );
};

export default Item;
