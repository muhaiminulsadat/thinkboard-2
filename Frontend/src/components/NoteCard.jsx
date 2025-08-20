import {PenSquare, PenSquareIcon, Trash2Icon} from "lucide-react";
import {Link} from "react-router";
import {formatDate} from "../lib/utils";
import toast from "react-hot-toast";

const NoteCard = ({note, setNotes}) => {
  console.log(note._id);

  const handleDelete = async (e, id) => {
    e.preventDefault();
    const confirmed = window.confirm(
      "Are you sure you want to delete this note?"
    );
    if (!confirmed) return;

    try {
      const response = await fetch(
        `https://thinkboard-2-qq96.onrender.com/api/notes/${id}`,
        {
          method: "DELETE",
        }
      );
      if (response.ok) {
        setNotes((prevNotes) => {
          return prevNotes.filter((note) => note._id !== id);
        });

        toast.success("Note deleted successfully!");
        // Optionally, you can also trigger a re-fetch of notes or update the UI
      } else {
        toast.error("Failed to delete note.");
      }
    } catch (error) {
      toast.error("An error occurred while deleting the note.");
    }
  };

  return (
    <Link
      to={`/notes/${note._id}`}
      className="card bg-base-200 shadow hover:shadow-xl transition-all duration-200 border-t-4 border-primary border-solid rounded"
    >
      <div className="card-body">
        <h3 className="card-title text-base-content">{note.title}</h3>
        <p className="text-base-content/70 line-clamp-3">{note.content}</p>
        <div className="card-actions justify-between items-center mt-4">
          <span className="text-sm text-base-content/60">
            {formatDate(note.createdAt)}
          </span>
          <div className="flex items-center gap-1">
            <PenSquareIcon className="size-4" />{" "}
            <button
              className="btn btn-ghost btn-xs text-error"
              onClick={(e) => handleDelete(e, note._id)}
            >
              <Trash2Icon className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};
export default NoteCard;
