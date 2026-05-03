import "./ToolCard.css"
import { Link } from "react-router-dom"

function ToolCard({ tool }) {
  return (
    <Link to={tool.path || "/"}>
      <div className="card">
        <h3>{tool.name}</h3>
      </div>
    </Link>
  )
}

export default ToolCard