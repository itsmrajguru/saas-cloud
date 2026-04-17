import { useState, useEffect } from 'react'

function App() {
  const [files, setFiles] = useState([])
  const [uploading, setUploading] = useState(false)
  const [status, setStatus] = useState({ message: '', type: '' })
  const [selectedFile, setSelectedFile] = useState(null)
  const [dragOver, setDragOver] = useState(false)

  const API_BASE = 'http://localhost:3000'

  useEffect(() => { loadFiles() }, [])

  const loadFiles = async () => {
    try {
      const res = await fetch(`${API_BASE}/files`)
      const data = await res.json()
      if (data.success) setFiles(data.files)
    } catch (err) { console.error('Failed to load files:', err) }
  }

  const handleFileChange = (e) => { if (e.target.files?.[0]) setSelectedFile(e.target.files[0]) }

  const uploadFile = async () => {
    if (!selectedFile) return alert('Select file first')
    setUploading(true)
    setStatus({ message: '⏳ Processing...', type: 'info' })
    const formData = new FormData()
    formData.append('file', selectedFile)
    try {
      const res = await fetch(`${API_BASE}/upload`, { method: 'POST', body: formData })
      const data = await res.json()
      if (data.success) {
        setStatus({ message: `✓ ${data.message}`, type: 'success' })
        setSelectedFile(null)
        loadFiles()
      } else setStatus({ message: `Error: ${data.error}`, type: 'error' })
    } catch { setStatus({ message: 'Server error', type: 'error' }) }
    finally { setUploading(false) }
  }

  const downloadFile = (fileName) => {
    window.location.href = `${API_BASE}/download/${fileName}`
  }

  return (
    <div className="app-container">

      {/* section 1 :Header Section */}
      <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
        <div className="header-line"></div>
        <h1 className="header-title">Nebula Cloud</h1>
        <p className="header-subtitle">Software as a Service — Secure HDFS Storage Controller</p>
      </header>

      <div style={{ width: '100%', maxWidth: '700px' }}>

        {/* section 2: Upload Section */}
        <section className="app-card">
          <div className="card-header">
            <span style={{ fontSize: '20px' }}>💾</span>
            <h2 className="card-title" style={{ fontSize: '18px' }}>Upload & Distribute</h2>
          </div>

          <div
            className="drop-zone"
            style={dragOver ? { borderColor: '#e67e22', backgroundColor: '#fdf2e6' } : {}}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); if (e.dataTransfer.files?.[0]) setSelectedFile(e.dataTransfer.files[0]) }}
            onClick={() => document.getElementById('fileInput').click()}
          >
            <div style={{ backgroundColor: '#fef2e6', width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '20px' }}>📁</span>
            </div>
            <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '2px' }}>
              {selectedFile ? selectedFile.name : 'Click or drag a file here'}
            </p>
            <p style={{ fontSize: '11px', color: '#9a7045', opacity: 0.7 }}>
              AES-256 Encrypted Distributed Storage
            </p>
            <input type="file" id="fileInput" className="hidden" onChange={handleFileChange} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '12px' }}>
            <button
              className="btn-primary"
              style={{ width: '100%', maxWidth: '250px', padding: '8px 20px' }}
              onClick={uploadFile}
              disabled={uploading}
            >
              <span style={{ fontSize: '14px' }}>🚀</span> {uploading ? '...' : 'Upload to HDFS'}
            </button>
          </div>

          {status.message && (
            <div className="status-bar" style={{ marginTop: '8px', padding: '6px 12px' }}>
              {status.message}
            </div>
          )}
        </section>

        {/* section 3:Explorer section */}
        <section className="app-card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div className="card-header" style={{ marginBottom: 0 }}>
              <span style={{ fontSize: '18px' }}>📂</span>
              <h2 className="card-title" style={{ fontSize: '18px' }}>Explorer</h2>
            </div>
            <button className="btn-dark" onClick={loadFiles}>Refresh</button>
          </div>

          <div className="scroll-container" style={{ overflowX: 'auto', maxHeight: '200px', overflowY: 'auto', paddingRight: '10px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ position: 'sticky', top: 0, background: 'white', zIndex: 1 }}>
                <tr>
                  <th className="table-header">FILE</th>
                  <th className="table-header">NODES</th>
                  <th className="table-header">DATE</th>
                  <th className="table-header" style={{ textAlign: 'right' }}>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {files.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ padding: '20px 0', textAlign: 'center', fontSize: '11px', color: '#9a7045', opacity: 0.5 }}>
                      No files in cluster
                    </td>
                  </tr>
                ) : (
                  files.map((file, idx) => (
                    <tr key={idx}>
                      <td className="table-cell" style={{ fontWeight: 'bold', color: '#2c3e50', fontSize: '12px' }}>{file.name}</td>
                      <td className="table-cell">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <span className="badge">{file.totalBlocks || 1}</span>
                        </div>
                      </td>
                      <td className="table-cell" style={{ fontSize: '11px', color: '#9a7045' }}>
                        {new Date(file.uploadedAt || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td className="table-cell" style={{ textAlign: 'right' }}>
                        <button className="btn-download" onClick={() => downloadFile(file.name)}>
                          Download
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}

export default App