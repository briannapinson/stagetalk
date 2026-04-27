import { useState, useCallback } from 'react';

const STORAGE_KEY = 'stagetalk-posts';

const SEED_POSTS = [
  {
    id: 'p1',
    title: 'Seeing Mitski live for the first time absolutely destroyed me (in the best way)',
    content:
      'I went in expecting to enjoy it. I did not expect to cry three times. The staging is minimal but her presence fills every square inch of the room. When she did "Nobody" I lost it completely.',
    img: '',
    key: '',
    votes: 47,
    ts: Date.now() - 3600000 * 14,
    comments: [
      {
        id: 'c1',
        text: 'The Nobody performance is genuinely one of the most haunting things I have ever seen live.',
        ts: Date.now() - 3600000 * 12,
      },
      {
        id: 'c2',
        text: "First time is always the most impactful. I've seen her three times now and each one hits different.",
        ts: Date.now() - 3600000 * 8,
      },
    ],
  },
  {
    id: 'p2',
    title: 'Hot take: festival headliners are getting lazier with their sets',
    content:
      "Coachella and Glastonbury used to be ground-breaking. Now it feels like every headliner does the exact same greatest hits run with minimal production surprises. Who's with me?",
    img: '',
    key: '',
    votes: 31,
    ts: Date.now() - 3600000 * 40,
    comments: [
      {
        id: 'c3',
        text: 'Partially agree but Beyoncé at Coachella was a genuine landmark moment.',
        ts: Date.now() - 3600000 * 35,
      },
    ],
  },
  {
    id: 'p3',
    title: 'The sound mixing at my local venue is genuinely criminal',
    content:
      "Third show this year at the same spot and the bass is ALWAYS too loud. You can't hear the vocals. I love the venue itself but whoever runs their board needs a lesson.",
    img: '',
    key: '',
    votes: 12,
    ts: Date.now() - 3600000 * 5,
    comments: [],
  },
];

function loadPosts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (_) {}
  return SEED_POSTS;
}

function savePosts(posts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch (_) {}
}

export function usePosts() {
  const [posts, setPosts] = useState(loadPosts);

  const updatePosts = useCallback((updater) => {
    setPosts((prev) => {
      const next = updater(prev);
      savePosts(next);
      return next;
    });
  }, []);

  const createPost = useCallback(
    ({ title, content, img, key }) => {
      const newPost = {
        id: 'p' + Date.now(),
        title,
        content,
        img,
        key,
        votes: 0,
        ts: Date.now(),
        comments: [],
      };
      updatePosts((prev) => [newPost, ...prev]);
      return newPost.id;
    },
    [updatePosts]
  );

  const editPost = useCallback(
    (id, { title, content, img }) => {
      updatePosts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, title, content, img } : p))
      );
    },
    [updatePosts]
  );

  const deletePost = useCallback(
    (id) => {
      updatePosts((prev) => prev.filter((p) => p.id !== id));
    },
    [updatePosts]
  );

  const upvotePost = useCallback(
    (id) => {
      updatePosts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, votes: p.votes + 1 } : p))
      );
    },
    [updatePosts]
  );

  const addComment = useCallback(
    (postId, text) => {
      const comment = { id: 'c' + Date.now(), text, ts: Date.now() };
      updatePosts((prev) =>
        prev.map((p) =>
          p.id === postId ? { ...p, comments: [...p.comments, comment] } : p
        )
      );
    },
    [updatePosts]
  );

  const deleteComment = useCallback(
    (postId, commentId) => {
      updatePosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? { ...p, comments: p.comments.filter((c) => c.id !== commentId) }
            : p
        )
      );
    },
    [updatePosts]
  );

  const getPost = useCallback((id) => posts.find((p) => p.id === id), [posts]);

  return {
    posts,
    getPost,
    createPost,
    editPost,
    deletePost,
    upvotePost,
    addComment,
    deleteComment,
  };
}
