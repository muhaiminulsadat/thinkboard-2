import {useState} from "react";
import {useNavigate, Link} from "react-router"; // Fixed import
import {ArrowLeftIcon, Sparkles} from "lucide-react";
import toast from "react-hot-toast";

const Create = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!title.trim() || !content.trim()) {
      toast.error("Title and content are required.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        "https://thinkboard-2-qq96.onrender.com/api/notes/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({title, content}),
        }
      );
      if (response.ok) {
        setTitle("");
        setContent("");
        // Optionally show a toast or redirect
        toast.success("Note created successfully!");
        navigate("/"); // Redirect to home page after creation
      } else {
        // Optionally show error toast
        toast.error("Failed to create note.");
      }
    } catch (error) {
      // Optionally show error toast
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-300 via-base-200 to-base-300">
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Floating Header Card */}
        <div className="bg-base-100/50 backdrop-blur-lg rounded-2xl p-4 mb-8 shadow-lg border border-primary/10">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="btn btn-ghost btn-sm gap-2 hover:bg-base-200/50"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              <span className="text-base-content/70">Back to Notes</span>
            </Link>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Create Note
              </h2>
            </div>
          </div>
        </div>

        {/* Main Form Card */}
        <div className="bg-base-100 rounded-2xl shadow-2xl border border-base-content/5 overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8">
            {/* Title Input Group */}
            <div className="space-y-3 mb-8">
              <label className="inline-block px-4 py-1 text-sm font-medium text-primary bg-primary/5 rounded-full">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give your note a title..."
                className="input input-lg w-full bg-base-200/50 border-2 border-transparent 
                          placeholder:text-base-content/30 focus:border-primary/30 
                          focus:bg-base-100 transition-all duration-300"
                autoFocus
              />
            </div>

            {/* Content Input Group */}
            <div className="space-y-3 mb-8">
              <label className="inline-block px-4 py-1 text-sm font-medium text-primary bg-primary/5 rounded-full">
                Content
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Start writing your thoughts here..."
                className="textarea textarea-lg w-full min-h-[300px] bg-base-200/50 
                          border-2 border-transparent placeholder:text-base-content/30 
                          focus:border-primary/30 focus:bg-base-100 
                          transition-all duration-300 resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg w-full transform hover:scale-[1.01] 
                       active:scale-[0.98] transition-all duration-200 
                       bg-gradient-to-r from-primary to-secondary hover:from-primary/90 
                       hover:to-secondary/90"
            >
              {loading ? (
                <span className="loading loading-dots loading-md"></span>
              ) : (
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  <span>Create Note</span>
                </div>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Create;
