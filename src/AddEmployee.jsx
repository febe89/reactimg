import { useState } from "react";

export default function AddEmployee() {
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    fetch("http://localhost:8080/files/upload", {
      method: "POST",
      body: formData
      // ❌ DO NOT set Content-Type manually
    })
      .then((res) => res.text())
      .then((data) => {
        alert(data);
        setFile(null);
      })
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h3>Upload File (FormData)</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button type="submit">Upload</button>
      </form>
    </div>
  );
}
