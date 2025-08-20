import {
  ArrowLeftIcon,
  LoaderIcon,
  Trash2Icon,
  PenSquareIcon,
  CheckIcon,
  XIcon,
} from "lucide-react";
import {useEffect, useState} from "react";
import {Link, useNavigate, useParams} from "react-router"; // Fix the import
import toast from "react-hot-toast";

const NoteDetail = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState("");
  const [editedContent, setEditedContent] = useState("");

  const navigate = useNavigate();
  const {id} = useParams();

  useEffect(() => {
    const fetchNote = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://thinkboard-2-qq96.onrender.com/api/notes/${id}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch note");
        }
        const data = await response.json();
        setNote(data);
      } catch (error) {
        toast.error("Failed to fetch note");
        setNote(null);
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, [id]);

  useEffect(() => {
    if (note) {
      setEditedTitle(note.title);
      setEditedContent(note.content);
    }
  }, [note]);

  const handleDelete = async () => {
    if (!note) return;
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    setSaving(true);
    try {
      const response = await fetch(
        `https://thinkboard-2-qq96.onrender.com/api/notes/${id}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw new Error("Failed to delete note");
      }
      toast.success("Note deleted!");
      navigate("/");
    } catch (error) {
      toast.error("Failed to delete note");
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async () => {
    if (!editedTitle.trim() || !editedContent.trim()) {
      toast.error("Title and content are required");
      return;
    }

    setSaving(true);
    try {
      const response = await fetch(
        `https://thinkboard-2-qq96.onrender.com/api/notes/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: editedTitle,
            content: editedContent,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update note");
      }

      const updatedNote = await response.json();
      setNote(updatedNote);
      setIsEditing(false);
      toast.success("Note updated successfully!");
      navigate(`/`);
    } catch (error) {
      toast.error("Failed to update note");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <LoaderIcon className="animate-spin size-10 text-primary" />
      </div>
    );
  }

  if (!note) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-base-200">
        <h2 className="text-2xl font-bold text-error mb-4">Note not found</h2>
        <Link to="/" className="btn btn-primary">
          <ArrowLeftIcon className="mr-2" /> Back to Notes
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 p-4">
      <div className="container mx-auto max-w-2xl px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="btn btn-ghost">
            <ArrowLeftIcon className="mr-2" /> Back to Notes
          </Link>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <button
                  className="btn btn-success btn-outline"
                  onClick={handleSave}
                  disabled={saving}
                >
                  {saving ? (
                    <LoaderIcon className="animate-spin size-4 mr-2" />
                  ) : (
                    <CheckIcon className="mr-2 size-4" />
                  )}
                  Save
                </button>
                <button
                  className="btn btn-error btn-outline"
                  onClick={() => {
                    setIsEditing(false);
                    setEditedTitle(note.title);
                    setEditedContent(note.content);
                  }}
                >
                  <XIcon className="mr-2 size-4" />
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-primary btn-outline"
                  onClick={() => setIsEditing(true)}
                >
                  <PenSquareIcon className="mr-2 size-4" />
                  Edit
                </button>
                <button
                  className="btn btn-error btn-outline"
                  onClick={handleDelete}
                  disabled={saving}
                >
                  {saving ? (
                    <LoaderIcon className="animate-spin size-4 mr-2" />
                  ) : (
                    <Trash2Icon className="mr-2 size-4" />
                  )}
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
        <div className="bg-base-100 rounded-xl shadow-lg p-8 border border-base-300">
          {isEditing ? (
            <div className="space-y-6">
              <div>
                <label className="label font-semibold">Title</label>
                <input
                  type="text"
                  value={editedTitle}
                  onChange={(e) => setEditedTitle(e.target.value)}
                  className="input input-bordered w-full focus:input-primary"
                  placeholder="Note title"
                />
              </div>
              <div>
                <label className="label font-semibold">Content</label>
                <textarea
                  value={editedContent}
                  onChange={(e) => setEditedContent(e.target.value)}
                  className="textarea textarea-bordered w-full min-h-[200px] focus:textarea-primary"
                  placeholder="Note content"
                />
              </div>
            </div>
          ) : (
            <>
              <h1 className="text-3xl font-bold text-primary mb-4 break-words">
                {note.title}
              </h1>
              <p className="text-base-content/80 text-lg whitespace-pre-line mb-6 break-words">
                {note.content}
              </p>
            </>
          )}
          <div className="flex justify-end text-sm text-base-content/60">
            {note.createdAt && (
              <span>Created: {new Date(note.createdAt).toLocaleString()}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteDetail;
