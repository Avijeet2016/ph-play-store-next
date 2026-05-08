import React from 'react';

const BASE_URL = "https://jsonplaceholder.typicode.com";

export const getBlog = async () => {
    const res = await fetch(`${BASE_URL}/posts`);
    if (!res.ok) {
        throw new Error("Failed to fetch post");
    }
    return res.json();
};

export const getBlogById = async (id) => {
    const res = await fetch(`${BASE_URL}/posts/${id}`);
    if (!res.ok) {
      throw new Error("Failed to fetch post");
    }
    return res.json();
};