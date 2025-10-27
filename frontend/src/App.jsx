import React, { useState } from "react";
import axios from "axios";
import { FaSearch } from "react-icons/fa";
import CollegeCard from "./components/CollegeCard";

export default function App() {
  const [results, setResults] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // filter inputs
  const [gmat, setGmat] = useState("");
  const [gpa, setGpa] = useState("");
  const [exp, setExp] = useState("");
  const [program, setProgram] = useState("MBA");

  const findMatches = async () => {
    // basic validation
    if (!gmat || !gpa || !program) {
      alert("Please provide GMAT, GPA and Program");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:4000/api/match", {
        gmat: Number(gmat),
        gpa: Number(gpa),
        exp: Number(exp || 0),
        program,
      });
      setResults(res.data.universities || []);
      setFiltered(res.data.universities || []);
      setSearch("");
    } catch (err) {
      console.error("Error fetching data", err);
      alert("Failed to fetch matches. Make sure the backend is running at http://localhost:4000");
    } finally {
      setLoading(false);
    }
  };

  // client-side search filter
  React.useEffect(() => {
    const filteredList = results.filter((r) =>
      r.name.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(filteredList);
  }, [search, results]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-blue-700">Right Fit Matcher 🎓</h1>
        <div className="flex items-center space-x-3">
          <select value={program} onChange={(e)=>setProgram(e.target.value)} className="border p-2 rounded-md shadow-sm">
            <option>MBA</option>
            <option>MS</option>
          </select>
        </div>
      </header>

      {/* Filter section */}
      <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <input type="number" placeholder="GMAT (0-800)" value={gmat} onChange={(e)=>setGmat(e.target.value)} className="p-2 border rounded"/>
          <input type="number" step="0.1" placeholder="GPA (0.0-4.0)" value={gpa} onChange={(e)=>setGpa(e.target.value)} className="p-2 border rounded"/>
          <input type="number" placeholder="Work Exp (yrs)" value={exp} onChange={(e)=>setExp(e.target.value)} className="p-2 border rounded"/>
          <select value={program} onChange={(e)=>setProgram(e.target.value)} className="p-2 border rounded">
            <option value="MBA">MBA</option>
            <option value="MS">MS</option>
          </select>
          <button onClick={findMatches} className="bg-blue-600 text-white px-4 py-2 rounded">Find Matches</button>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <FaSearch className="absolute top-3 left-3 text-gray-400" />
        <input
          type="text"
          placeholder="Search College..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border pl-10 pr-4 py-2 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Results */}
      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : filtered.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((uni, index) => (
            <CollegeCard key={uni.id} uni={uni} rank={index + 1} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-10">No results found</p>
      )}
    </div>
  );
}
