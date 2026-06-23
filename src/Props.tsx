
function props(props){

    return (
      <div className="font-serif text-xl border border-fuchsia-300 rounded-lg p-2 w-60 text-center">
        <p>Name: {props.name}</p>
        <p>Age: {props.age}</p>
        <p>Student: {props.isStudent ? 'Yes' : 'No'}</p>
      </div>
    );
}

props.defaultProps={
    name: 'Guest',
    age: 0,
    isprops: false
}

export default props

