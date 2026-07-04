import React from 'react';
import BlogsList from './BlogsList';
import useFetch from './useFetch';

const Home = () => {
  const {
    data: blogs,
    isPending,
    error,
  } = useFetch('http://localhost:8000/blogs');

  // const handleDelete = (blogId) => {
  //   const newBlogs = blogs.filter((blog) => blog.id !== blogId);
  //   setData(newBlogs);
  // };

  return (
    <div className="home">
      <h1>Blogs Page</h1>
      {error && <div style={{ color: 'red', fontWeight: '500' }}>{error}</div>}
      {isPending && <div>Loading Blogs...</div>}
      {blogs && (
        <BlogsList
          blogs={blogs}
          title="All Blogs"
          // handleDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default Home;
