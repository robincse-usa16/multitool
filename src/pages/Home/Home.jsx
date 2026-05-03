import Navbar from "../../components/Navbar/Navbar"
import ToolCard from "../../components/ToolCard/ToolCard"
import "./Home.css"

function Home() {
  const tools = [
    {
      name: "Image Compressor",
      path: "/image-compressor",
    },
    {
      name: "Image Resizer",
      path: "/image-resizer",
    },
    {
      name: "Background Remover",
      path: "/background-remover",
    },
    {
      name: "PDF Merge",
      path: "/pdf-merge",
    },
    {
      name: "PDF Split",
      path: "/pdf-split",
    },
    {
      name: "PDF to Word",
      path: "/pdf-to-word",
    },
    {
      name: "File Converter",
      path: "/file-converter",
    },
    {
      name: "AI Text Tool",
      path: "/ai-text-tool",
    },
  ]

  return (
    <div>
      <Navbar />

      <div className="home-container">
        <h1 className="title">All-in-One MultiTool Website</h1>
        <p className="subtitle">
          Use powerful tools in one place – Image, PDF, AI & More
        </p>

        <div className="tool-grid">
          {tools.map((tool, index) => (
            <ToolCard key={index} tool={tool} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home