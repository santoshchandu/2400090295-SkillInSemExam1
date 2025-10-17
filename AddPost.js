import React, { useState } from 'react';
import axios from 'axios';

const AddPost = () => {
  const [post, setPost] = useState({
    title: '',
    body: ''
  });

  const [successMessage, setSuccessMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPost({ ...post, [name]: value });
  };


  const handleSubmit = (e) => {
    e.preventDefault(); 


    const newPost = {
      title: post.title,
      body: post.body,
      userId: 1,
    };

    axios.post('https://jsonplaceholder.typicode.com/posts', newPost)
      .then(response => {
        console.log('Post created successfully:', response.data);
        setSuccessMessage(`Success! Your post "${response.data.title}" was created with ID: ${response.data.id}`);
        

        setPost({ title: '', body: '' });
      })
      .catch(error => {

        console.error('There was an error creating the post!', error);
        setSuccessMessage(''); 
      });
  };

  return (
    <div>
      <h2>Create a New Post</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={post.title}
            onChange={handleInputChange}
            required
          />
        </div>
        <br />
        <div>
          <label htmlFor="body">Body:</label>
          <textarea
            id="body"
            name="body"
            value={post.body}
            onChange={handleInputChange}
            required
          />
        </div>
        <br />
        <button type="submit">Add Post</button>
      </form>
      {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
    </div>
  );
};

export default AddPost;