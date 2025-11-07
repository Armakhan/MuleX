import React, { useState, useRef } from "react";
import { Folder2Open, Send } from "react-bootstrap-icons";
import ResultData from "./ResultData";

const AddData = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setFileName(file.name);
    }
  };

  const handleSend = () => {
    if (selectedFile) {
      // Handle file upload logic here
      console.log("Sending file:", selectedFile);
      alert(`File "${fileName}" is ready to send!`);
      // Add your file processing logic here
    }
  };

  const handleFolderClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        backgroundColor: "#ffffff",
        borderRadius: "50px",
        padding: "12px 20px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        maxWidth: "800px",
        margin: "20px auto",
        gap: "15px",
      }}
    >
      <Folder2Open size={30} color="#4a90e2" onClick={handleFolderClick} />

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        accept=".txt,.json,.xml,.csv"
        style={{ display: "none" }}
      />

      {/* Text Input / Display */}
      <div
        style={{
          flex: 1,
          fontSize: "1rem",
          color: fileName ? "#000000" : "#999999",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {fileName || "Choose a file to upload"}
      </div>

      <div onClick={handleSend}>
        <Send size={20} />
      </div>
    </div>
  );
};

export default AddData;
