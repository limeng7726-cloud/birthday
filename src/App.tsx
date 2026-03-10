import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddBirthday from "./pages/AddBirthday";
import EditBirthday from "./pages/EditBirthday";
import BirthdayDetail from "./pages/BirthdayDetail";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddBirthday />} />
        <Route path="/edit/:id" element={<EditBirthday />} />
        <Route path="/detail/:id" element={<BirthdayDetail />} />
      </Routes>
    </Router>
  );
}
