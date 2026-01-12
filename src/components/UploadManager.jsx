import { useState, useRef } from 'react';
import * as XLSX from 'xlsx';

export default function UploadManager({ words, onAddWords, onUpdateImage, onReset }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    processFile(file);
  };

  const processFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet);

      // Validate and format data
      const newWords = jsonData.map((row) => ({
        english: row.english || row.English || '',
        spanish: row.spanish || row.Spanish || '',
        example: row.example || row.Example || row['Function / Example'] || ''
      })).filter(w => w.english && w.spanish);

      if (newWords.length > 0) {
        onAddWords(newWords);
        alert(`Successfully added ${newWords.length} words!`);
      } else {
        alert('No valid words found. Please ensure columns are: english, spanish, example');
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handleImageUpload = (id, e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      onUpdateImage(id, e.target.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="upload-container">
      <div className="section">
        <h3>Import Excel File</h3>
        <p className="instruction">
          Upload an .xlsx file with columns: <strong>english, spanish, example</strong>
        </p>

        <div
          className={`dropzone ${isDragging ? 'dragging' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const file = e.dataTransfer.files[0];
            if (file) processFile(file);
          }}
          onClick={() => fileInputRef.current.click()}
        >
          <span className="icon">📂</span>
          <p>Click to upload or drag and drop Excel file</p>
          <input
            type="file"
            ref={fileInputRef}
            accept=".xlsx, .xls"
            style={{ display: 'none' }}
            onChange={handleFileUpload}
          />
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <h3>Manage Images</h3>
          <button className="btn btn-secondary danger" onClick={onReset}>
            Reset to Default
          </button>
        </div>

        <div className="words-table-container">
          <table className="words-table">
            <thead>
              <tr>
                <th>Word</th>
                <th>Translation</th>
                <th>Image</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {words.map((word) => (
                <tr key={word.id}>
                  <td>{word.english}</td>
                  <td>{word.spanish}</td>
                  <td>
                    {word.image ? (
                      <img src={word.image} alt={word.english} className="thumbnail" />
                    ) : (
                      <span className="no-image">No image</span>
                    )}
                  </td>
                  <td>
                    <label className="btn btn-small">
                      Upload Image
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => handleImageUpload(word.id, e)}
                      />
                    </label>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .upload-container {
          display: flex;
          flex-direction: column;
          gap: 3rem;
          max-width: 800px;
          margin: 0 auto;
        }

        .section {
          background-color: var(--surface-color);
          padding: 2rem;
          border-radius: var(--border-radius);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .instruction {
          color: var(--text-muted);
          margin-bottom: 1.5rem;
        }

        .dropzone {
          border: 2px dashed rgba(255, 255, 255, 0.1);
          border-radius: var(--border-radius);
          padding: 3rem;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dropzone:hover, .dropzone.dragging {
          border-color: var(--primary-color);
          background-color: rgba(99, 102, 241, 0.05);
        }

        .icon {
          font-size: 3rem;
          display: block;
          margin-bottom: 1rem;
        }

        .words-table-container {
          overflow-x: auto;
        }

        .words-table {
          width: 100%;
          border-collapse: collapse;
        }

        .words-table th, .words-table td {
          padding: 1rem;
          text-align: left;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .words-table th {
          color: var(--text-muted);
          font-weight: 600;
        }

        .thumbnail {
          width: 50px;
          height: 50px;
          object-fit: cover;
          border-radius: 8px;
        }

        .no-image {
          color: var(--text-muted);
          font-size: 0.8rem;
          font-style: italic;
        }

        .btn-small {
          padding: 0.5rem 1rem;
          font-size: 0.8rem;
          background-color: rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          cursor: pointer;
          display: inline-block;
        }

        .btn-small:hover {
          background-color: var(--primary-color);
          color: white;
        }

        .danger {
          color: var(--error-color);
          border-color: rgba(239, 68, 68, 0.2);
        }
        
        .danger:hover {
          background-color: rgba(239, 68, 68, 0.1);
        }
      `}</style>
    </div>
  );
}
