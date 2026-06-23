import Cutepfp from "./assets/Cute card component.jpg";

function Card() {
  return (
    <div className="p-3">
      <div className="  border border-gray-300 rounded shadow-xl p-3 max-w-2xs text-center justify-items-center space-y-2 ">
        <img
          src={Cutepfp}
          alt={Cutepfp}
          className="h-50 w-50 object-cover rounded-full "
        />
        <p className="font-bold text-2xl">About Me</p>
        <p className="font-serif text-gray-500">
          I am currently learning React & I am also a Student.{" "}
        </p>
      </div>
    </div>
  );
}

export default Card;
