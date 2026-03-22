import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useDiaryStore } from './store/diaryStore';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import EditorPage from './pages/EditorPage';
import DetailPage from './pages/DetailPage';
import TagsPage from './pages/TagsPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  const { isAuthenticated, initAuth } = useDiaryStore();

  useEffect(() => {
    initAuth();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <LoginPage />} />
        <Route path="/register" element={isAuthenticated ? <Navigate to="/" /> : <RegisterPage />} />
        <Route path="/" element={isAuthenticated ? <HomePage /> : <Navigate to="/login" />} />
        <Route path="/editor" element={isAuthenticated ? <EditorPage /> : <Navigate to="/login" />} />
        <Route path="/editor/:id" element={isAuthenticated ? <EditorPage /> : <Navigate to="/login" />} />
        <Route path="/diary/:id" element={isAuthenticated ? <DetailPage /> : <Navigate to="/login" />} />
        <Route path="/tags" element={isAuthenticated ? <TagsPage /> : <Navigate to="/login" />} />
        <Route path="/settings" element={isAuthenticated ? <SettingsPage /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
