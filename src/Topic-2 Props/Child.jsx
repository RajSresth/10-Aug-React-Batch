
// default props
// flag level destructuring
const Child = ({ age=1, fullname="user", city="pune"}) => {
     
    return <div>
        <h3>Fullname: {fullname}</h3>
        <h3>Age: {age}</h3>
        <h3>City: {city}</h3>
    </div>
};

export default Child;



