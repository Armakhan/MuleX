import React from "react";
import { Card } from "react-bootstrap";

const ResultData = () => {
  const sampleText = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sampleText);
    alert("Text copied to clipboard!");
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([sampleText], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "sample-text.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <Card>
      <Card.Body>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "15px",
          }}
        >
          <Card.Title>Response Data</Card.Title>
          <div style={{ display: "flex", gap: "15px" }}>
            <i
              className="bi bi-clipboard"
              onClick={handleCopy}
              style={{
                fontSize: "1rem",
                cursor: "pointer",
                color: "#0d6efd",
              }}
              title="Copy Text"
            ></i>
            <i
              className="bi bi-download"
              onClick={handleDownload}
              style={{
                fontSize: "1rem",
                cursor: "pointer",
                color: "#198754",
              }}
              title="Download Text"
            ></i>
          </div>
        </div>
        <Card.Text>{sampleText}</Card.Text>
      </Card.Body>
    </Card>
  );
};
export default ResultData;
