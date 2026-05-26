import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./modules/auth/Login";
import Register from "./modules/auth/Register";

import MapView from "./modules/navigation/components/MapView";
import MapEditor from "./modules/editor/components/MapEditor";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/map" element={
          <ProtectedRoute>
            <MapView />
          </ProtectedRoute>
        } />

        <Route path="/editor" element={
          <ProtectedRoute role="admin">
            <MapEditor />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}