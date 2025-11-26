import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ChatBotRAGPage from '@/components/ChatBotRAGPage';

import LoginPage from '@/components/LoginPage';
import ProtectedRoute from '@/components/ProtectedRoute';
import PDFUpload from '@/components/PDFUpload';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* prettier-ignore */}
        <Route path='/' element={<LoginPage />} />
        {/* prettier-ignore */}
        <Route path='/chat' element={<ProtectedRoute><ChatBotRAGPage /></ProtectedRoute>} />
        {/* prettier-ignore */}
        <Route path='/upload' element={ <ProtectedRoute><PDFUpload /></ProtectedRoute>} />
        {/* prettier-ignore */}
        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
