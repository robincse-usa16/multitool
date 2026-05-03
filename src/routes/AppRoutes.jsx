import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "../pages/Home/Home"

// Tools
import ImageCompressor from "../pages/tools/ImageCompressor/ImageCompressor"
import ImageResizer from "../pages/tools/ImageResizer/ImageResizer"
import BackgroundRemover from "../pages/tools/BackgroundRemover/BackgroundRemover"
import PdfMerge from "../pages/tools/PdfMarge/PdfMerge"
import PdfSplit from "../pages/tools/PdfSplit/PdfSplit"
import PdfToWord from "../pages/tools/PdfToWord/PdfToWord"
import FileConverter from "../pages/tools/FileConverter/FileConverter"
import AiTextTool from "../pages/tools/AiTextTool/AiTextTool"

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/image-compressor" element={<ImageCompressor />} />
        <Route path="/image-resizer" element={<ImageResizer />} />
        <Route path="/background-remover" element={<BackgroundRemover />} />
        <Route path="/pdf-merge" element={<PdfMerge />} />
        <Route path="/pdf-split" element={<PdfSplit />} />
        <Route path="/pdf-to-word" element={<PdfToWord />} />
        <Route path="/file-converter" element={<FileConverter />} />
        <Route path="/ai-text-tool" element={<AiTextTool />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes