import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import usePost from "@/hooks/fetchingSinglePosts";
import useMutationPostComment from "@/hooks/commentsPost";
import usePostComments from "@/hooks/fetchingPostCmments";

function SingleBlogPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: comments } = usePostComments(id);
  const { data: post, error, isLoading, refetch, isError } = usePost(id);
  const [comment, setComment] = useState({ content: "" });
  const { mutate, isPending: submitting, error: postErr } = useMutationPostComment();

  const handleChange = (e) => {
    setComment({ ...comment, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.content.trim()) return;
    mutate({ id, comment }, { onSuccess: () => setComment({ content: "" }) });
  };

  function capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  if (isError)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-stone-500 text-xl font-light">Could not load post</p>
        <button
          onClick={refetch}
          className="px-6 py-2 rounded-lg bg-stone-600 text-white hover:bg-stone-700 transition-colors">
          Retry
        </button>
      </div>
    );

  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin size-10 rounded-full border-4 border-stone-200 border-t-stone-500" />
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-stone-500 hover:text-stone-700 mb-8 font-light transition-colors">
        ← Back
      </button>

      <article className="bg-white rounded-xl shadow-lg overflow-hidden">
        <img
          src={post.featured_image_url_full}
          alt={post.title}
          className="w-full h-64 md:h-80 object-cover"
        />

        <div className="p-8 md:p-12">
          <div className="flex items-center mb-6">
            <span className="bg-stone-100 text-stone-700 text-sm font-medium px-3 py-1 rounded-full">
              {post.category?.name}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="prose prose-lg max-w-none text-gray-700">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>

          <div className="flex items-center my-8 pt-8 border-t border-gray-200">
            <div className="w-12 h-12 bg-gradient-to-r from-stone-400 to-zinc-300 rounded-full flex items-center justify-center text-white font-semibold text-lg">
              {capitalize(post.user.name.charAt(0))}
            </div>
            <div className="ml-4">
              <p className="font-medium text-gray-900">{capitalize(post.user?.name)}</p>
              <p className="text-gray-500 text-xs">
                {new Date(post?.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        {/* Comments list */}
        <div className="px-8 md:px-12 pb-8 border-t border-gray-100">
          <h3 className="text-xl text-gray-600 font-light mt-6 mb-4">
            Comments ({comments?.length ?? 0})
          </h3>
          <div className="flex flex-col gap-3">
            {comments?.length === 0 && (
              <p className="text-gray-400 font-light text-sm">No comments yet. Be the first!</p>
            )}
            {comments?.map((c) => (
              <div key={c.id} className="flex gap-3 py-4 border-t border-gray-100">
                <div className="w-10 h-10 shrink-0 bg-gradient-to-r from-stone-400 to-zinc-300 rounded-full flex items-center justify-center text-white font-semibold">
                  {capitalize(c.user.name.charAt(0))}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <p className="font-medium text-gray-800 text-sm">{capitalize(c.user?.name)}</p>
                    <p className="text-gray-400 text-xs">
                      {new Date(c?.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="text-xs text-stone-400 mb-1">Team {c.user?.team_name}</p>
                  <p className="text-gray-700 text-sm">{c.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add comment */}
        <div className="px-8 md:px-12 pb-10 border-t border-gray-100">
          <h3 className="text-xl text-gray-600 font-light mt-6 mb-4">Add a comment</h3>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <textarea
              name="content"
              onChange={handleChange}
              value={comment.content}
              placeholder="Write your comment..."
              className="border p-3 border-gray-300 h-32 rounded-xl outline-none focus:ring-2 focus:ring-stone-300 text-gray-600 resize-none"
            />
            {postErr && <p className="text-red-400 text-sm">{postErr.message}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="self-start px-6 py-2.5 text-white rounded-lg bg-gradient-to-r from-stone-600 to-stone-400 hover:brightness-110 active:brightness-95 disabled:opacity-60 transition-all">
              {submitting ? "Posting..." : "Post comment"}
            </button>
          </form>
        </div>
      </article>
    </div>
  );
}

export default SingleBlogPost;
