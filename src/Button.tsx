function Button() {
  const Click = (event) => console.log((event.target.textContent = "U DID IT!🎀"));

  // const handleClick2=(name)=>console.log(`${name} stop clicking the button`)

  return (
    <button
      className="rounded-full p-2  bg-fuchsia-300 hover:bg-fuchsia-400 text-xl font-serif shadow"
      onDoubleClick={() => Click(event)}
    >
      Click 2 times🎀
    </button>
  );
}

export default Button;
