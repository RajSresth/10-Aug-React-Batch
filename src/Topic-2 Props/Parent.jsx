import Child from "./Child";

const Parent = () => {
    const fullname = "Raj";
    const age = 20;
    const city="Noida"

  return (
    <div id="parent">
      <h2>Parent Component</h2>
      <Child city={city} age={age} fullname={fullname} />
    </div>
  );
};

export default Parent;



