import React, { useState } from "react";
import API from "../services/api";
import "./Createpost.css"; // <-- import CSS

function Createpost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('content', content);
      if (image) {
        formData.append('image', image);
      }

      const res = await API.post("/posts", formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log("Post created:", res.data);
      setTitle("");
      setContent("");
      setImage(null);
      setImagePreview(null);
      // Reset file input
      const fileInput = document.getElementById('image-upload');
      if (fileInput) fileInput.value = '';
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="create-post-form">
      <h2>Create New Post</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={6}
      />
      <div className="image-upload-section">
        <label htmlFor="image-upload" className="image-upload-label">
          📷 Upload Image (Optional)
        </label>
        <input
          id="image-upload"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="image-upload-input"
        />
        {imagePreview && (
          <div className="image-preview">
            <img src={imagePreview} alt="Preview" className="preview-image" />
            <button
              type="button"
              onClick={() => {
                setImage(null);
                setImagePreview(null);
                document.getElementById('image-upload').value = '';
              }}
              className="remove-image-btn"
            >
              ❌ Remove Image
            </button>
          </div>
        )}
      </div>
      <button type="submit">Create Post</button>
    </form>
  );
}

export default Createpost;
