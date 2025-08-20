import {Link} from "react-router";

const NoNotesFound = () => {
  return (
    <div>
      <div className="flex flex-col items-center justify-center py-16">
        <svg
          width="80"
          height="80"
          viewBox="0 0 24 24"
          fill="none"
          className="mb-4 text-base-content/40"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="3"
            y="5"
            width="18"
            height="14"
            rx="2"
            fill="currentColor"
            opacity="0.08"
          />
          <rect
            x="7"
            y="9"
            width="10"
            height="2"
            rx="1"
            fill="currentColor"
            opacity="0.18"
          />
          <rect
            x="7"
            y="13"
            width="6"
            height="2"
            rx="1"
            fill="currentColor"
            opacity="0.18"
          />
          <rect
            x="3"
            y="5"
            width="18"
            height="14"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
        <h3 className="text-2xl font-bold text-base-content mb-2">
          No notes found
        </h3>
        <p className="text-base-content/60 mb-6 text-center">
          You haven&apos;t created any notes yet.
          <br />
          Click the <span className="font-semibold text-primary">
            "Create"
          </span>{" "}
          button to add your first note!
        </p>
        <Link to="/create" className="btn btn-primary btn-wide">
          Create Note
        </Link>
      </div>
    </div>
  );
};
export default NoNotesFound;
