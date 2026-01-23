import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/teacher"
        element={
          <PrivateRoute role="TEACHER">
            <TeacherDashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/student"
        element={
          <PrivateRoute role="STUDENT">
            <StudentDashboard />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
