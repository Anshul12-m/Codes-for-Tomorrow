import { createContext, useContext, useEffect, useState } from "react";

const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 6;

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();

      setTimeout(() => {
        setPosts(data);
        setLoading(false);
      }, 5000); // 5 seconds loading
    };

    fetchPosts();
  }, []);

  // Remove card
  const removePost = (id) => {
    const updated = posts.filter((post) => post.id !== id);
    setPosts(updated);
  };

  // Pagination logic
  const totalPages = Math.ceil(posts.length / postsPerPage);

  const indexOfLast = currentPage * postsPerPage;
  const indexOfFirst = indexOfLast - postsPerPage;
  const currentPosts = posts.slice(indexOfFirst, indexOfLast);

  return (
    <PostContext.Provider
      value={{
        posts,
        loading,
        currentPage,
        setCurrentPage,
        currentPosts,
        totalPages,
        postsPerPage,
        removePost,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

export const usePosts = () => useContext(PostContext);