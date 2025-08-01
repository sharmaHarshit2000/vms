import Dashboard from "./components/Dashboard";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-sm px-6 py-4 mb-6">
        <h1 className="text-2xl font-extrabold tracking-tight text-center">VMS Dashboard</h1>
      </header>

      <main className="px-4 sm:px-6 lg:px-8">
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
