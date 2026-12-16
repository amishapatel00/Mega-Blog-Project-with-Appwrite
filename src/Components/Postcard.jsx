import { Link } from "react-router-dom";
import AppwriteImage from "./AppwriteImage";

function Postcard({ $id, title, featuredimage }) {
  return (
    <Link to={`/post/${$id}`}>
      <div className="w-full bg-gray-100 rounded-xl p-4">
        <div className="w-full justify-center mb-4">
          {featuredimage ? (
            <AppwriteImage
              fileId={featuredimage}
              alt={title}
              className="rounded-xl w-full h-48 object-cover"
            />
          ) : (
            <p>Image not available</p>
          )}
        </div>

        <h2 className="text-xl font-bold">{title}</h2>
      </div>
    </Link>
  );
}

export default Postcard;
