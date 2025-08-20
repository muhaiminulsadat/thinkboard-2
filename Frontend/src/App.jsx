import {Route, Routes} from "react-router";
import Home from "./pages/Home";
import Create from "./pages/Create";
import NoteDetail from "./pages/NoteDetail";
import toast from "react-hot-toast";

const App = () => {
  return (
    <div data-theme="night">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/notes/:id" element={<NoteDetail />} />
      </Routes>
    </div>
  );
};
export default App;
