import { PostProvider, usePosts } from "./context/PostContext";
import PostCard from "./components/PostCard";
import Pagination from "./components/Pagination";

const PostList = () => {
  const { loading, currentPosts } = usePosts();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      <Pagination />
    </div>
  );
};

export default function App() {
  return (
    <PostProvider>
      <PostList />
    </PostProvider>
  );
}