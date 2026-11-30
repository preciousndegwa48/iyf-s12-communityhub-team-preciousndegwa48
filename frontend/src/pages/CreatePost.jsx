import CreatePostForm from '../components/Post/CreatePostForm.jsx';
export default function CreatePost({ onAddPost }) {
     return<div><h2>Create Post</h2><CreatePostForm onAddPost={onAddPost} /></div>;
  }
