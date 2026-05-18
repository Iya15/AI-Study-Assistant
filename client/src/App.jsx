import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages will be imported here as they are built in later milestones
// import HomePage from './pages/HomePage';
// import LoginPage from './pages/LoginPage';
// import DashboardPage from './pages/DashboardPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
        <Routes>
          {/* Placeholder — routes will be added per milestone */}
          <Route
            path="/"
            element={
              <div className="flex items-center justify-center min-h-screen">
                <div className="text-center space-y-4">
                  <h1 className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">
                    AI Study Assistant
                  </h1>
                  <p className="text-gray-500 dark:text-gray-400">
                    Project scaffolding complete. Ready to build.
                  </p>
                </div>
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
