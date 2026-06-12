import { usePosts } from "../context/PostContext";

const PostCard = ({ post }) => {
  const { removePost } = usePosts();

  return (
    <div className="bg-white rounded-xl shadow-md p-5 relative">
      <button
        onClick={() => removePost(post.id)}
        className="absolute top-2 right-3 text-red-500 text-xl"
      >
        ✕
      </button>

      <h2 className="font-bold text-lg mb-2">{post.title}</h2>
      <p className="text-gray-600 text-sm">{post.body}</p>
      <img src={`https://picsum.photos/600/400?random=${post.id}`} alt="post" 
      className="w-full h-40 object-cover rounded-lg mb-1 mt-4"/>
    </div>
  );
};

export default PostCard;