import { Routes, Route } from "react-router-dom";
import NotesListPage from "./pages/NotesListPage";
import AddNotePage from "./pages/AddNotePage";

function App() {
    return (
        <Routes>
            <Route path="/" element={<NotesListPage />} />
            <Route path="/add" element={<AddNotePage />} />
        </Routes>
    );
}

export default App;
