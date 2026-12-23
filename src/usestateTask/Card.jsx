
import { SquarePen } from "lucide-react";

const Card = ({ user, updateName, updateEmail, updatePhoneNumber }) => {
  return (
    <div className="card">
      <div className="img">
        <img
          className="image"
          src="https://i.pravatar.cc/150"
          alt={user.name}
        />
      </div>

      <div className="text">
        <h2>
          Name: {user.name}
          <SquarePen
            color="red"
            cursor="pointer"
            size={20}
            onClick={() => updateName(user.id)}
          />
        </h2>

        <h3>
          Email: {user.email}
          <SquarePen
            color="red"
            cursor="pointer"
            size={20}
            onClick={() => updateEmail(user.id)}
          />
        </h3>

        <p>
          Phone No: {user.phone}
          <SquarePen
            color="red"
            cursor="pointer"
            size={20}
            onClick={() => updatePhoneNumber(user.id)}
          />
        </p>
      </div>
    </div>
  );
};

export default Card;
