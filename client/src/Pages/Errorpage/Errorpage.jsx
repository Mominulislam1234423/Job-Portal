import { Link } from "react-router-dom";

export default function Errorpage() {
  return (
    <div>
      <h2>Page is not pount</h2>
      <Link>
        <button className="btn btn-primary">Back</button>
      </Link>
    </div>
  );
}
