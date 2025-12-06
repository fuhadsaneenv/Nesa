import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import TodoApp from "./Pages/TodoApp";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/todos" replace />} />

        <Route path="/todos" element={<TodoApp />} />

        <Route
          path="*"
          element={
            <div className="text-center mt-20 text-xl">Page Not Found</div>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;