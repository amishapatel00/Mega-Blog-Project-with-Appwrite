import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import service from "../Appwrite/confg";
import { Button, Container } from "../Components";
import AppwriteImage from "../Components/AppwriteImage";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth.userData);

  const isAuthor =
    post && userData
      ? post.userid === userData.$id || post.userId === userData.$id
      : false;

  useEffect(() => {
    if (slug) {
      service.getPost(slug).then((post) => {
        if (post) {
          setPost(post);
        } else {
          navigate("/");
        }
      });
    } else {
      navigate("/");
    }
  }, [slug, navigate]);

  const deletePost = () => {
    service.deletePost(post.$id).then((status) => {
      if (status) {
        if (post.featuredimage) {
          service.deleteFile(post.featuredimage);
        }
        navigate("/");
      }
    });
  };

  return post ? (
    <div className="py-8">
      <Container>
        <div className="w-full flex justify-center items-center min-h-24 mb-4 relative border rounded-xl p-2">
          {post.featuredimage ? (
            <AppwriteImage
              fileId={post.featuredimage}
              alt={post.title}
              className="rounded-xl max-h-[450px] max-w-full object-contain"
            />
          ) : (
            <p className="py-8 text-gray-600">Image not available</p>
          )}

          {isAuthor && (
            <div className="absolute right-6 top-6">
              <Link to={`/edit-post/${post.$id}`}>
                <Button bgColor="bg-green-500" className="mr-3">
                  Edit
                </Button>
              </Link>

              <Button bgColor="bg-red-500" onClick={deletePost}>
                Delete
              </Button>
            </div>
          )}
        </div>

        <div className="w-full mb-6">
          <h1 className="text-2xl font-bold">{post.title}</h1>
        </div>

        <div className="browser-css">{parse(post.content || "")}</div>
      </Container>
    </div>
  ) : null;
}
