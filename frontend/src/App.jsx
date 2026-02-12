import { useState } from "react";

function App() {
  const [fieldA, setFieldA] = useState("");
  const [fieldB, setFieldB] = useState("");
  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8000/api/sum", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ a: fieldA || null, b: fieldB || null }), // the || null is to ensure the empty error from backend
      });
      const data = await response.json();
      setIsError(!response.ok);
      setResult(data.error ?? data.sum);
    } catch (error) {
      setIsError(true);
      console.error("Error submitting data:", error);
      setResult("Error submitting data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Symfony + React</h1>
        <p className="text-gray-500 mb-6">Primitivo Vejar - Technical test</p>
        <div className="flex items-center justify-center gap-4 mb-6">
          <input type="text" placeholder="Field A" value={fieldA} onChange={(e) => setFieldA(e.target.value)} className="w-full px-4 py-2 border-2 border-blue-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="text" placeholder="Field B" value={fieldB} onChange={(e) => setFieldB(e.target.value)} className="w-full px-4 py-2 border-2 border-blue-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button onClick={handleSubmit} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200">
            Calculate
          </button>
        </div>
        {loading && <p className="text-gray-400">Calculating...</p>}
        {!loading && !isError && result !== null && <p className="text-blue-600 font-semibold">Result: {result}</p>}
        {!loading && isError && <p className="text-red-500 mt-4">Error: {result}</p>}
      </div>
    </div>
  );
}

export default App;
