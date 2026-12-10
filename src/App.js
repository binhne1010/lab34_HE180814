import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import StudentDetail from './pages/StudentDetail';
import Home from './pages/Home';
import Students from './pages/Students';
import students from './data/student';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="page-container">
          <Routes>
            <Route path="/" element={<Home students={students} />} />
            <Route path="/students" element={<Students students={students} />} />
            <Route path="/students/:studentId" element={<StudentDetail students={students} />} />
            <Route path="*" element={<Home students={students} />} />
          </Routes>
        </main>
        <footer className="app-footer">Student Management System</footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
