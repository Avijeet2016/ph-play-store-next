import React from 'react';
import { getBlog } from './services/blogService';

const BlogPage = async () => {
    const posts = await getBlog();
    console.log(posts);
    return (
      <div>
        <h2>Blog Page</h2>
        
      </div>
    );
};

export default BlogPage;