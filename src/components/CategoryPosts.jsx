import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import useCategoryPosts from "@/hooks/fetchingCategoryPosts";

const categoryColors = {
  Technology: "bg-blue-500/50",
  Health: "bg-pink-500/50",
  Education: "bg-amber-500/50",
  Religion: "bg-zinc-500/50",
  History: "bg-emerald-500/50",
  Philosophy: "bg-teal-300/50",
  Politics: "bg-green-300/50",
  Art: "bg-slate-500/50",
  Business: "bg-gray-500/50",
  Fashion: "bg-fuchsia-500/50",
  Lifestyle: "bg-teal-500/50",
  Travel: "bg-yellow-500/50",
  Food: "bg-orange-500/50",
  Entertainment: "bg-purple-500/50",
  Sports: "bg-green-500/50",
  Science: "bg-indigo-500/50",
  default: "bg-red-500/50",
};

const categoryTextColors = {
  Technology: "text-blue-700",
  Health: "text-pink-700",
  Education: "text-amber-700",
  Religion: "text-zinc-700",
  History: "text-emerald-700",
  Philosophy: "text-teal-700",
  Politics: "text-green-700",
  Art: "text-slate-700",
  Business: "text-gray-700",
  Fashion: "text-fuchsia-700",
  Lifestyle: "text-teal-700",
  Travel: "text-yellow-700",
  Food: "text-orange-700",
  Entertainment: "text-purple-700",
  Sports: "text-green-700",
  Science: "text-indigo-700",
  default: "text-red-700",
};

function CategoryPosts() {
  const { categoryPosts } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, isError, error, refetch } = useCategoryPosts(categoryPosts);

  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin size-10 rounded-full border-4 border-stone-200 border-t-stone-500" />
      </div>
    );

  if (isError)
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-stone-500 text-xl font-light">Could not load posts</p>
        <p className="text-red-400 text-sm">{error?.message}</p>
        <button
          onClick={refetch}
          className="px-6 py-2 rounded-lg bg-stone-600 text-white hover:bg-stone-700 transition-colors">
          Retry
        </button>
      </div>
    );

  return (
    <div className="w-11/12 mx-auto py-8">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="text-stone-500 hover:text-stone-700 font-light transition-colors">
          ← Back
        </button>
        <h2 className="text-2xl font-light text-stone-600">{categoryPosts}</h2>
        <span className="text-stone-400 text-sm">({data?.length ?? 0} posts)</span>
      </div>

      {data?.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] gap-2">
          <p className="text-stone-400 text-xl font-light">No posts in this category yet.</p>
          <button
            onClick={() => navigate(-1)}
            className="text-stone-500 hover:underline font-light">
            Browse other categories
          </button>
        </div>
      ) : (
        <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {data?.map((post) => (
            <div key={post?.id}>
              <article className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-shadow duration-300 flex flex-col h-[500px]">
                <img
                  src={post.featured_image_url_full}
                  alt={post.title}
                  className="w-full h-56 object-cover"
                />
                <div className="flex flex-col flex-1 p-5">
                  <span
                    className={`text-sm font-medium uppercase tracking-wide p-1 rounded-t-md rounded-bl-md
                      ${categoryTextColors[post?.category?.name] || categoryTextColors.default}
                      ${categoryColors[post?.category?.name] || categoryColors.default}`}>
                    {post.category?.name}
                  </span>
                  <h2 className="text-xl font-semibold text-gray-900 mt-2 line-clamp-2">
                    <Link to={`/home/post/${post.id}`}>{post.title}</Link>
                  </h2>
                  <p
                    dangerouslySetInnerHTML={{ __html: post.content }}
                    className="mt-2 text-gray-600 text-sm line-clamp-3"
                  />
                  <div className="flex items-center mt-auto pt-4 border-t border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="h-8 w-8 bg-stone-500 rounded-full flex items-center justify-center text-white text-xs">
                        {post.user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{post.user.name}</p>
                        <p className="text-xs text-gray-500">{post.user.team_name}</p>
                      </div>
                    </div>
                    <span className="ml-auto text-xs text-gray-400">
                      {new Date(post.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </main>
      )}
    </div>
  );
}

export default CategoryPosts;
