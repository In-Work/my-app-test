import Item from "./Item";

const Items = ({ items, cb }) => {
  return (
    <div>
      {items.map((item) => (
        <>
          <Item id={item.id} name={item.name} cb={cb} />
        </>
      ))}
    </div>
  );
};

export default Items;
