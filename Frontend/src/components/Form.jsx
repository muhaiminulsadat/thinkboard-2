const Form = () => {
  return (
    <div>
      <form className="bg-seconday text-gray-500 max-w-[340px] max-w-2xl: mx-4 p-6 text-left text-sm rounded-lg border border-gray-300/60">
        <label className="font-medium" htmlFor="email">
          Project Title
        </label>
        <input
          id="email"
          className="w-full border mt-1.5 mb-4 border-gray-500/30 outline-none rounded py-2.5 px-3"
          type="email"
          placeholder="Enter title"
          required
        />
        <label className="font-medium" htmlFor="content">
          Content
        </label>
        <textarea
          rows="3"
          id="content"
          className="w-full resize-none border mt-1.5 border-gray-500/30 outline-none rounded py-2.5 px-3"
          type="email"
          placeholder="Enter content"
          required
        ></textarea>
        <div className="flex items-center justify-between">
          <button
            type="submit"
            className="my-3 bg-indigo-500 py-2 px-5 rounded text-white font-medium"
          >
            Post
          </button>
        </div>
      </form>
    </div>
  );
};
export default Form;
