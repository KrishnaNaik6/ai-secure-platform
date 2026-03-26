import { useState } from "react";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const analyzeFile = async () => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("input_type", "log");

    const res = await axios.post(
      "http://localhost:5000/analyze",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    setResult(res.data);
  };

  return (
    <div>
      <h1>AI Secure Platform</h1>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <button onClick={analyzeFile}>Upload & Analyze</button>

      {result && (
        <pre>{JSON.stringify(result, null, 2)}</pre>
      )}
    </div>
  );
}

export default App;