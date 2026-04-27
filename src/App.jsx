import { useState } from 'react';
import Masthead from './components/Masthead';
import HomeFeed from './components/HomeFeed';
import PostDetail from './components/PostDetail';
import PostForm from './components/PostForm';
import { usePosts } from './hooks/usePosts';

export default function App() {
  const {
    posts,
    getPost,
    createPost,
    editPost,
    deletePost,
    upvotePost,
    addComment,
    deleteComment,
  } = usePosts();

  const [selectedPostId, setSelectedPostId] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const selectedPost = selectedPostId ? getPost(selectedPostId) : null;

  function handleSelectPost(id) {
    setSelectedPostId(id);
  }

  function handleCloseDetail() {
    setSelectedPostId(null);
  }

  function handleCreatePost(fields) {
    createPost(fields);
    setShowCreateForm(false);
  }

  function handleEditPost(id, fields) {
    editPost(id, fields);
    // force re-render of detail by keeping selectedPostId
  }

  function handleDeletePost(id) {
    deletePost(id);
    setSelectedPostId(null);
  }

  return (
    <>
      <Masthead
        onNewPost={() => setShowCreateForm(true)}
        onHome={() => { setSelectedPostId(null); setShowCreateForm(false); }}
      />

      <HomeFeed
        posts={posts}
        onSelectPost={handleSelectPost}
        onNewPost={() => setShowCreateForm(true)}
      />

      {selectedPost && (
        <PostDetail
          post={selectedPost}
          onClose={handleCloseDetail}
          onUpvote={upvotePost}
          onEdit={handleEditPost}
          onDelete={handleDeletePost}
          onAddComment={addComment}
          onDeleteComment={deleteComment}
        />
      )}

      {showCreateForm && (
        <PostForm
          post={null}
          onSubmit={handleCreatePost}
          onClose={() => setShowCreateForm(false)}
        />
      )}
    </>
  );
}
