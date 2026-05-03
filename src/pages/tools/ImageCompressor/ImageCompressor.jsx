import { useState } from "react"
import "./ImageCompressor.css"

function ImageCompressor() {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleUpload = async () => {
    if (!file) return alert("Select image first")

    const formData = new FormData()
    formData.append("image", file)

    setLoading(true)

    try {
      const response = await fetch("http://localhost:5000/compress", {
        method: "POST",
        body: formData,
      })

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)

      const a = document.createElement("a")
      a.href = url
      a.download = "compressed.jpg"
      a.click()
    } catch (error) {
      console.error(error)
      alert("Error compressing image")
    }

    setLoading(false)
  }

  return (
    <div className="image-compressor">
      <h2>Image Compressor</h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      {file && (
        <div>
          <p>{file.name}</p>
          <button onClick={handleUpload} disabled={loading}>
            {loading ? "Compressing..." : "Compress Image"}
          </button>
        </div>
      )}
    </div>
  )
}

export default ImageCompressor