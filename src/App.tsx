import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-white text-gray-900 antialiased">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/analyze/:username" element={<Dashboard />} />
          <Route
            path="/about"
            element={
              <main className="flex flex-1 items-center justify-center px-4">
                <div className="max-w-md text-center">
                  <h1 className="text-2xl font-bold text-gray-900">About</h1>
                  <p className="mt-3 text-sm leading-relaxed text-gray-500">
                    GitHub Profile Analyzer helps recruiters and developers understand GitHub
                    profiles through structured analysis of repositories, technologies, activity,
                    and overall developer quality signals.
                  </p>
                </div>
              </main>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
