"use client"

import { useEffect, useRef, useState } from "react"
import Toolbar from "./Toolbar"
import CanvasControls from "./CanvasControls"
import FileControls from "./FileControls"
import ColorPicker from "./ColorPicker"
import LineWidthControl from "./LineWidthControl"
import ShapeTools from "./ShapeTools"
import UserList from "./UserList"
import { cn } from "@/lib/utils"
import { useTheme } from "next-themes"
import { useHotkeys } from "react-hotkeys-hook"

const Whiteboard = () => {

    const { theme } = useTheme()

    const canvasRef = useRef(null)
    const tempCanvasRef = useRef(null)
    const containerRef = useRef(null)
    const laserTimeoutRef = useRef(null)
    const toolbarRef = useRef(null)

    const [ctx, setCtx] = useState(null)
    const [tempCtx, setTempCtx] = useState(null)
    const [isDrawing, setIsDrawing] = useState(false)
    const [tool, setTool] = useState("pencil")
    const [drawingOptions, setDrawingOptions] = useState({
      color: "#000000",
      width: 3,
      opacity: 1,
    })
    const [lastPoint, setLastPoint] = useState(null)
    const [currentShape, setCurrentShape] = useState(null)
    const [history, setHistory] = useState([])
    const [redoStack, setRedoStack] = useState([])
    const [scale, setScale] = useState(1)
    const [offset, setOffset] = useState({ x: 0, y: 0 })
    const [isPanning, setIsPanning] = useState(false)
    const [panStart, setPanStart] = useState(null)
    const [users, setUsers] = useState([{ id: "1", name: "You", color: "#3B82F6", isActive: true }])
    const [showColorPicker, setShowColorPicker] = useState(false)
    const [showLineWidthControl, setShowLineWidthControl] = useState(false)
    const [showShapeTools, setShowShapeTools] = useState(false)
    const [points, setPoints] = useState([])
    const [laserPoints, setLaserPoints] = useState([])
    const [colorPickerPosition, setColorPickerPosition] = useState({ x: 0, y: 0 })
    const [lineWidthPosition, setLineWidthPosition] = useState({ x: 0, y: 0 })
    const [shapeToolsPosition, setShapeToolsPosition] = useState({ x: 0, y: 0 })
  
    // Initialize canvas
    useEffect(() => {
      if (!canvasRef.current || !tempCanvasRef.current) return
  
      const canvas = canvasRef.current
      const tempCanvas = tempCanvasRef.current
      const context = canvas.getContext("2d")
      const tempContext = tempCanvas.getContext("2d")
  
      if (!context || !tempContext) return
  
      // Set canvas size to match container
      const resizeCanvas = () => {
        if (!containerRef.current || !canvas || !tempCanvas) return
  
        const { width, height } = containerRef.current.getBoundingClientRect()
  
        // Set display size
        canvas.style.width = `${width}px`
        canvas.style.height = `${height}px`
        tempCanvas.style.width = `${width}px`
        tempCanvas.style.height = `${height}px`
  
        // Set actual size in memory (scaled)
        const dpr = window.devicePixelRatio || 1
        canvas.width = Math.floor(width * dpr)
        canvas.height = Math.floor(height * dpr)
        tempCanvas.width = Math.floor(width * dpr)
        tempCanvas.height = Math.floor(height * dpr)
  
        // Scale context to match
        context.scale(dpr, dpr)
        tempContext.scale(dpr, dpr)
  
        // Clear and redraw everything
        redrawCanvas(context)
      }
  
      setCtx(context)
      setTempCtx(tempContext)
      resizeCanvas()
  
      window.addEventListener("resize", resizeCanvas)
  
      return () => {
        window.removeEventListener("resize", resizeCanvas)
      }
    }, [])
  
    // Redraw canvas when history changes
    useEffect(() => {
      if (!ctx) return
      redrawCanvas(ctx)
    }, [history, scale, offset, theme])
  
    // Keyboard shortcuts
    useHotkeys("ctrl+z, cmd+z", (e) => {
      e.preventDefault()
      handleUndo()
    })
  
    useHotkeys("ctrl+shift+z, cmd+shift+z", (e) => {
      e.preventDefault()
      handleRedo()
    })
  
    useHotkeys("ctrl+s, cmd+s", (e) => {
      e.preventDefault()
      handleSave()
    })
  
    // Drawing functions
    const startDrawing = (e) => {
      if (!ctx || !tempCtx || !canvasRef.current) return
  
      // Handle panning with spacebar or middle mouse button
      if (tool === "pan" || (e).button === 1) {
        setIsPanning(true)
        const point = getPointFromEvent(e)
        setPanStart(point)
        return
      }
  
      // Don't draw if not left mouse button (unless touch)
      if ((e).button !== undefined && (e).button !== 0) return
  
      setIsDrawing(true)
      const point = getPointFromEvent(e)
      setLastPoint(point)
      setPoints([point])
  
      if (["rectangle", "circle", "line", "triangle", "diamond", "arrow"].includes(tool)) {
        // Start a new shape
        setCurrentShape({
          type: tool,
          startPoint: point,
          endPoint: point,
          options: { ...drawingOptions },
        })
  
        // Clear temp canvas
        clearTempCanvas()
      } else if (tool === "laser") {
        // For laser pointer, start tracking points
        setLaserPoints([point])
  
        // Clear previous timeout
        if (laserTimeoutRef.current) {
          clearTimeout(laserTimeoutRef.current)
        }
  
        // Draw initial laser point
        tempCtx.globalAlpha = 0.7
        tempCtx.beginPath()
        tempCtx.arc(point.x, point.y, drawingOptions.width, 0, Math.PI * 2)
        tempCtx.fillStyle = drawingOptions.color
        tempCtx.fill()
      } else {
        // For freehand drawing tools
        tempCtx.globalAlpha = drawingOptions.opacity
        tempCtx.beginPath()
        tempCtx.moveTo(point.x, point.y)
        tempCtx.lineTo(point.x, point.y)
        tempCtx.strokeStyle = drawingOptions.color
        tempCtx.lineWidth = drawingOptions.width
  
        if (tool === "pencil") {
          tempCtx.lineCap = "butt"
          tempCtx.lineJoin = "miter"
        } else {
          tempCtx.lineCap = "round"
          tempCtx.lineJoin = "round"
        }
  
        tempCtx.stroke()
      }
    }
  
    const draw = (e) => {
      e.preventDefault()
  
      if (!ctx || !tempCtx || !canvasRef.current) return
  
      // Handle panning - use requestAnimationFrame to smooth out the panning
      if (isPanning && panStart) {
        const point = getPointFromEvent(e)
  
        requestAnimationFrame(() => {
          if (!panStart) return
  
          const dx = point.x - panStart.x
          const dy = point.y - panStart.y
  
          setOffset((prev) => ({
            x: prev.x + dx,
            y: prev.y + dy,
          }))
  
          setPanStart(point)
        })
  
        return
      }
  
      if (!isDrawing) {
        // For laser pointer, show temporary dot following cursor even when not drawing
        if (tool === "laser" && tempCtx) {
          const point = getPointFromEvent(e)
  
          // Clear temp canvas
          clearTempCanvas()
  
          // Draw laser dot
          tempCtx.globalAlpha = 0.5
          tempCtx.beginPath()
          tempCtx.arc(point.x, point.y, drawingOptions.width, 0, Math.PI * 2)
          tempCtx.fillStyle = drawingOptions.color
          tempCtx.fill()
        }
  
        return
      }
  
      const point = getPointFromEvent(e)
      setPoints((prev) => [...prev, point])
  
      if (["rectangle", "circle", "line", "triangle", "diamond", "arrow"].includes(tool) && currentShape) {
        // Update the current shape as we drag
        setCurrentShape({
          ...currentShape,
          endPoint: point,
        })
  
        // Clear temp canvas and redraw shape preview
        clearTempCanvas()
        drawShape(tempCtx, {
          ...currentShape,
          endPoint: point,
        })
      } else if (tool === "laser") {
        // For laser pointer, update points and redraw
        setLaserPoints((prev) => [...prev, point])
  
        // Clear temp canvas
        clearTempCanvas()
  
        // Draw laser trail with fading effect
        if (laserPoints.length > 1) {
          // Draw fading segments
          for (let i = 1; i < laserPoints.length; i++) {
            const fadeRatio = 1 - (i / laserPoints.length) * 0.8 // Fade out gradually
  
            tempCtx.globalAlpha = 0.5 * fadeRatio
            tempCtx.beginPath()
            tempCtx.moveTo(laserPoints[i - 1].x, laserPoints[i - 1].y)
            tempCtx.lineTo(laserPoints[i].x, laserPoints[i].y)
            tempCtx.strokeStyle = drawingOptions.color
            tempCtx.lineWidth = drawingOptions.width * fadeRatio
            tempCtx.lineCap = "round"
            tempCtx.lineJoin = "round"
            tempCtx.stroke()
          }
  
          // Draw current point
          tempCtx.globalAlpha = 0.7
          tempCtx.beginPath()
          tempCtx.arc(point.x, point.y, drawingOptions.width, 0, Math.PI * 2)
          tempCtx.fillStyle = drawingOptions.color
          tempCtx.fill()
        }
  
        // Set timeout to gradually fade out laser trail
        if (laserTimeoutRef.current) {
          clearTimeout(laserTimeoutRef.current)
        }
  
        // Start fading out older points
        if (laserPoints.length > 20) {
          setLaserPoints((prev) => prev.slice(-20))
        }
  
        // Set timeout to clear laser trail after inactivity
        laserTimeoutRef.current = setTimeout(() => {
          clearTempCanvas()
        }, 500) // Shorter timeout for more responsive fading
      } else if (tool === "eraser") {
        // For eraser
        if (!lastPoint) return
  
        ctx.globalCompositeOperation = "destination-out"
        ctx.beginPath()
        ctx.moveTo(lastPoint.x, lastPoint.y)
        ctx.lineTo(point.x, point.y)
        ctx.strokeStyle = "rgba(0,0,0,1)"
        ctx.lineWidth = drawingOptions.width * 2
        ctx.lineCap = "round"
        ctx.lineJoin = "round"
        ctx.stroke()
        ctx.globalCompositeOperation = "source-over"
      } else if (tool === "brush") {
        // For brush
        if (!lastPoint) return
  
        // Clear temp canvas
        clearTempCanvas()
  
        // Draw all points for a smooth brush stroke
        tempCtx.globalAlpha = drawingOptions.opacity
        tempCtx.beginPath()
        tempCtx.moveTo(points[0].x, points[0].y)
  
        for (let i = 1; i < points.length; i++) {
          tempCtx.lineTo(points[i].x, points[i].y)
        }
  
        tempCtx.strokeStyle = drawingOptions.color
        tempCtx.lineWidth = drawingOptions.width
        tempCtx.lineCap = "round"
        tempCtx.lineJoin = "round"
        tempCtx.stroke()
      } else if (tool === "pen") {
        // For pen
        if (!lastPoint) return
  
        // Clear temp canvas
        clearTempCanvas()
  
        // Draw smooth curve through all points
        tempCtx.globalAlpha = drawingOptions.opacity
        tempCtx.beginPath()
        tempCtx.moveTo(points[0].x, points[0].y)
  
        // Use quadratic curves for smoothness
        for (let i = 1; i < points.length; i++) {
          const p1 = points[i - 1]
          const p2 = points[i]
  
          const midPoint = {
            x: (p1.x + p2.x) / 2,
            y: (p1.y + p2.y) / 2,
          }
  
          tempCtx.quadraticCurveTo(p1.x, p1.y, midPoint.x, midPoint.y)
        }
  
        tempCtx.strokeStyle = drawingOptions.color
        tempCtx.lineWidth = drawingOptions.width
        tempCtx.lineCap = "round"
        tempCtx.lineJoin = "round"
        tempCtx.stroke()
      } else {
        // For pencil
        if (!lastPoint) return
  
        // Clear temp canvas
        clearTempCanvas()
  
        // Draw all points for a pixelated pencil stroke
        tempCtx.globalAlpha = drawingOptions.opacity
        tempCtx.beginPath()
        tempCtx.moveTo(points[0].x, points[0].y)
  
        for (let i = 1; i < points.length; i++) {
          tempCtx.lineTo(points[i].x, points[i].y)
        }
  
        tempCtx.strokeStyle = drawingOptions.color
        tempCtx.lineWidth = drawingOptions.width
        tempCtx.lineCap = "butt"
        tempCtx.lineJoin = "miter"
        tempCtx.stroke()
      }
  
      setLastPoint(point)
    }
  
    const endDrawing = () => {
      if (!ctx || !tempCtx) return
  
      // Handle end of panning
      if (isPanning) {
        setIsPanning(false)
        setPanStart(null)
        return
      }
  
      if (!isDrawing) return
  
      setIsDrawing(false)
      setLastPoint(null)
  
      // Finalize shapes
      if (["rectangle", "circle", "line", "triangle", "diamond", "arrow"].includes(tool) && currentShape) {
        // Draw the final shape on the main canvas
        drawShape(ctx, currentShape)
  
        // Add to history
        setHistory((prev) => [
          ...prev,
          {
            type: "shape",
            shape: currentShape,
          },
        ])
  
        setCurrentShape(null)
        setRedoStack([])
  
        // Clear temp canvas
        clearTempCanvas()
      } else if (tool === "laser") {
        // For laser pointer, start fading out
        const fadeOut = () => {
          if (laserPoints.length > 0) {
            setLaserPoints((prev) => {
              // Remove the oldest point
              const newPoints = prev.slice(1)
  
              // If we still have points, continue fading
              if (newPoints.length > 0) {
                // Redraw with fewer points
                if (tempCtx) {
                  clearTempCanvas()
  
                  for (let i = 1; i < newPoints.length; i++) {
                    const fadeRatio = 1 - (i / newPoints.length) * 0.8
  
                    tempCtx.globalAlpha = 0.5 * fadeRatio
                    tempCtx.beginPath()
                    tempCtx.moveTo(newPoints[i - 1].x, newPoints[i - 1].y)
                    tempCtx.lineTo(newPoints[i].x, newPoints[i].y)
                    tempCtx.strokeStyle = drawingOptions.color
                    tempCtx.lineWidth = drawingOptions.width * fadeRatio
                    tempCtx.lineCap = "round"
                    tempCtx.lineJoin = "round"
                    tempCtx.stroke()
                  }
                }
  
                // Schedule next fade
                setTimeout(fadeOut, 50)
              } else {
                // No more points, clear canvas
                clearTempCanvas()
              }
  
              return newPoints
            })
          }
        }
  
        // Start the fade out animation
        fadeOut()
      } else if (tool !== "eraser" && points.length > 1) {
        // Transfer temp canvas to main canvas
        ctx.drawImage(
          tempCtx.canvas,
          0,
          0,
          tempCtx.canvas.width,
          tempCtx.canvas.height,
          0,
          0,
          ctx.canvas.width,
          ctx.canvas.height,
        )
  
        // Add to history
        setHistory((prev) => [
          ...prev,
          {
            type: "path",
            tool,
            points: [...points],
            options: { ...drawingOptions },
          },
        ])
  
        setRedoStack([])
  
        // Clear temp canvas
        clearTempCanvas()
      } else if (tool === "eraser" && points.length > 1) {
        // Add eraser action to history
        setHistory((prev) => [
          ...prev,
          {
            type: "path",
            tool: "eraser",
            points: [...points],
            options: { ...drawingOptions, width: drawingOptions.width * 2 },
          },
        ])
  
        setRedoStack([])
      }
  
      setPoints([])
    }
  
    // Helper functions
    const getPointFromEvent = (e) => {
      if (!canvasRef.current) {
        return { x: 0, y: 0 }
      }
  
      const rect = canvasRef.current.getBoundingClientRect()
      let clientX, clientY
  
      // Handle both mouse and touch events
      if ((e).touches) {
        clientX = (e).touches[0].clientX
        clientY = (e).touches[0].clientY
      } else {
        clientX = (e).clientX
        clientY = (e).clientY
      }
  
      // Calculate the point directly without using scale in the divisor
      // This prevents the shifting issue when drawing near the bottom
      return {
        x: (clientX - rect.left) / scale - offset.x / scale,
        y: (clientY - rect.top) / scale - offset.y / scale,
      }
    }
  
    const clearTempCanvas = () => {
      if (!tempCtx) return
  
      const canvas = tempCtx.canvas
      tempCtx.clearRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio)
    }
  
    const redrawCanvas = (context) => {
      const canvas = context.canvas
      context.clearRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio)
  
      // Set background color based on theme
      const bgColor = theme === "dark" ? "#1f2937" : "#ffffff"
      context.fillStyle = bgColor
      context.fillRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio)
  
      // Apply transformations for pan and zoom
      context.save()
      context.translate(offset.x, offset.y)
      context.scale(scale, scale)
  
      // Redraw all history items
      history.forEach((item) => {
        if (item.type === "path") {
          drawPath(context, item)
        } else if (item.type === "shape") {
          drawShape(context, item.shape)
        } else if (item.type === "image") {
          drawImage(context, item)
        }
      })
  
      context.restore()
    }
  
    const drawPath = (context, item) => {
      if (item.type !== "path" || item.points.length < 2) return
  
      const { tool, points, options } = item
  
      context.globalAlpha = options.opacity
      context.beginPath()
  
      if (tool === "eraser") {
        context.globalCompositeOperation = "destination-out"
        context.strokeStyle = "rgba(0,0,0,1)"
        context.lineWidth = options.width
        context.lineCap = "round"
        context.lineJoin = "round"
  
        context.moveTo(points[0].x, points[0].y)
        for (let i = 1; i < points.length; i++) {
          context.lineTo(points[i].x, points[i].y)
        }
      } else if (tool === "pen") {
        // Draw smooth curves for pen
        context.globalCompositeOperation = "source-over"
        context.strokeStyle = options.color
        context.lineWidth = options.width
        context.lineCap = "round"
        context.lineJoin = "round"
  
        context.moveTo(points[0].x, points[0].y)
  
        // Use quadratic curves for smoothness
        for (let i = 1; i < points.length; i++) {
          const p1 = points[i - 1]
          const p2 = points[i]
  
          const midPoint = {
            x: (p1.x + p2.x) / 2,
            y: (p1.y + p2.y) / 2,
          }
  
          context.quadraticCurveTo(p1.x, p1.y, midPoint.x, midPoint.y)
        }
      } else if (tool === "brush") {
        // Draw brush strokes
        context.globalCompositeOperation = "source-over"
        context.strokeStyle = options.color
        context.lineWidth = options.width
        context.lineCap = "round"
        context.lineJoin = "round"
  
        context.moveTo(points[0].x, points[0].y)
        for (let i = 1; i < points.length; i++) {
          context.lineTo(points[i].x, points[i].y)
        }
      } else {
        // Draw regular lines for pencil
        context.globalCompositeOperation = "source-over"
        context.strokeStyle = options.color
        context.lineWidth = options.width
        context.lineCap = "butt"
        context.lineJoin = "miter"
  
        context.moveTo(points[0].x, points[0].y)
        for (let i = 1; i < points.length; i++) {
          context.lineTo(points[i].x, points[i].y)
        }
      }
  
      context.stroke()
      context.globalCompositeOperation = "source-over"
      context.globalAlpha = 1
    }
  
    const drawShape = (context, shape) => {
      const { type, startPoint, endPoint, options } = shape
  
      context.globalAlpha = options.opacity
      context.strokeStyle = options.color
      context.lineWidth = options.width
      context.lineCap = "round"
      context.lineJoin = "round"
      context.beginPath()
  
      if (type === "rectangle") {
        const width = endPoint.x - startPoint.x
        const height = endPoint.y - startPoint.y
        context.rect(startPoint.x, startPoint.y, width, height)
      } else if (type === "circle") {
        const radius = Math.sqrt(Math.pow(endPoint.x - startPoint.x, 2) + Math.pow(endPoint.y - startPoint.y, 2))
        context.arc(startPoint.x, startPoint.y, radius, 0, Math.PI * 2)
      } else if (type === "line") {
        context.moveTo(startPoint.x, startPoint.y)
        context.lineTo(endPoint.x, endPoint.y)
      } else if (type === "triangle") {
        // Draw triangle
        const width = endPoint.x - startPoint.x
        const height = endPoint.y - startPoint.y
  
        context.moveTo(startPoint.x, endPoint.y) // Bottom left
        context.lineTo(startPoint.x + width / 2, startPoint.y) // Top middle
        context.lineTo(endPoint.x, endPoint.y) // Bottom right
        context.closePath()
      } else if (type === "diamond") {
        // Draw diamond
        const width = endPoint.x - startPoint.x
        const height = endPoint.y - startPoint.y
        const centerX = startPoint.x + width / 2
        const centerY = startPoint.y + height / 2
  
        context.moveTo(centerX, startPoint.y) // Top
        context.lineTo(endPoint.x, centerY) // Right
        context.lineTo(centerX, endPoint.y) // Bottom
        context.lineTo(startPoint.x, centerY) // Left
        context.closePath()
      } else if (type === "arrow") {
        // Draw arrow
        const dx = endPoint.x - startPoint.x
        const dy = endPoint.y - startPoint.y
        const angle = Math.atan2(dy, dx)
        const length = Math.sqrt(dx * dx + dy * dy)
  
        // Arrow shaft
        context.moveTo(startPoint.x, startPoint.y)
        context.lineTo(endPoint.x, endPoint.y)
  
        // Arrow head
        const headLength = Math.min(length * 0.3, 20) // Adjust head size
        const headWidth = headLength * 0.5
  
        context.lineTo(
          endPoint.x - headLength * Math.cos(angle - Math.PI / 6),
          endPoint.y - headLength * Math.sin(angle - Math.PI / 6),
        )
        context.moveTo(endPoint.x, endPoint.y)
        context.lineTo(
          endPoint.x - headLength * Math.cos(angle + Math.PI / 6),
          endPoint.y - headLength * Math.sin(angle + Math.PI / 6),
        )
      }
  
      context.stroke()
      context.globalAlpha = 1
    }
  
    const drawImage = (context, item) => {
      if (item.type !== "image") return
  
      const img = new Image()
      img.onload = () => {
        context.drawImage(img, item.x, item.y, item.width, item.height)
      }
      img.src = item.src
    }
  
    // Action handlers
    const handleUndo = () => {
      if (history.length === 0) return
  
      const lastItem = history[history.length - 1]
      setHistory((prev) => prev.slice(0, -1))
      setRedoStack((prev) => [...prev, lastItem])
    }
  
    const handleRedo = () => {
      if (redoStack.length === 0) return
  
      const lastItem = redoStack[redoStack.length - 1]
      setRedoStack((prev) => prev.slice(0, -1))
      setHistory((prev) => [...prev, lastItem])
    }
  
    const handleClear = () => {
      if (!ctx) return
  
      // Add current state to history before clearing
      setHistory([])
      setRedoStack([])
      setCurrentShape(null)
  
      redrawCanvas(ctx)
    }
  
    const handleZoomIn = () => {
      setScale((prev) => Math.min(prev * 1.2, 5))
    }
  
    const handleZoomOut = () => {
      setScale((prev) => Math.max(prev / 1.2, 0.5))
    }
  
    const handleResetZoom = () => {
      setScale(1)
      setOffset({ x: 0, y: 0 })
    }
  
    const handleSave = () => {
      if (!canvasRef.current) return
  
      const link = document.createElement("a")
      link.download = "whiteboard.png"
      link.href = canvasRef.current.toDataURL("image/png")
      link.click()
    }
  
    const handleImport = (e) => {
      if (!ctx || !e.target.files || e.target.files.length === 0) return
  
      const file = e.target.files[0]
      const reader = new FileReader()
  
      reader.onload = (event) => {
        if (!event.target || !ctx) return
  
        const img = new Image()
        img.onload = () => {
          // Calculate scaling to fit the image
          const canvas = ctx.canvas
          const width = canvas.width / window.devicePixelRatio
          const height = canvas.height / window.devicePixelRatio
  
          // Calculate scaling to fit the image
          const scale = Math.min(width / img.width, height / img.height) * 0.8
  
          const x = (width - img.width * scale) / 2
          const y = (height - img.height * scale) / 2
  
          // Draw the image
          ctx.drawImage(img, x, y, img.width * scale, img.height * scale)
  
          // Add the image to history
          setHistory((prev) => [
            ...prev,
            {
              type: "image",
              x,
              y,
              width: img.width * scale,
              height: img.height * scale,
              src: event.target.result,
            },
          ])
  
          setRedoStack([])
        }
  
        img.src = event.target.result
      }
  
      reader.readAsDataURL(file)
    }
  
    const handleToolChange = (newTool) => {
      setTool(newTool)
  
      // Close any open panels
      setShowColorPicker(false)
      setShowLineWidthControl(false)
      setShowShapeTools(false)
    }
  
    const handleColorChange = (color) => {
      setDrawingOptions((prev) => ({ ...prev, color }))
      setShowColorPicker(false)
    }
  
    const handleWidthChange = (width) => {
      setDrawingOptions((prev) => ({ ...prev, width }))
    }
  
    const handleOpacityChange = (opacity) => {
      setDrawingOptions((prev) => ({ ...prev, opacity }))
    }
  
    const handleColorPickerToggle = (e) => {
      if (!toolbarRef.current) return
  
      const rect = toolbarRef.current.getBoundingClientRect()
      const buttonRect = (e.currentTarget).getBoundingClientRect()
  
      setColorPickerPosition({
        x: buttonRect.left - rect.left,
        y: buttonRect.bottom - rect.top,
      })
  
      setShowColorPicker(!showColorPicker)
      setShowLineWidthControl(false)
      setShowShapeTools(false)
    }
  
    const handleLineWidthToggle = (e) => {
      if (!toolbarRef.current) return
  
      const rect = toolbarRef.current.getBoundingClientRect()
      const buttonRect = (e.currentTarget).getBoundingClientRect()
  
      setLineWidthPosition({
        x: buttonRect.left - rect.left,
        y: buttonRect.bottom - rect.top,
      })
  
      setShowLineWidthControl(!showLineWidthControl)
      setShowColorPicker(false)
      setShowShapeTools(false)
    }
  
    const handleShapeToolsToggle = (e) => {
      if (!toolbarRef.current) return
  
      const rect = toolbarRef.current.getBoundingClientRect()
      const buttonRect = (e.currentTarget).getBoundingClientRect()
  
      setShapeToolsPosition({
        x: buttonRect.left - rect.left,
        y: buttonRect.bottom - rect.top,
      })
  
      setShowShapeTools(!showShapeTools)
      setShowColorPicker(false)
      setShowLineWidthControl(false)
    }
  
    return (
      <div className="flex flex-col h-[80vh] rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-lg">
        {/* Top toolbar */}
        <div
          ref={toolbarRef}
          className="relative flex items-center justify-between p-2 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center space-x-2">
            <Toolbar
              activeTool={tool}
              onToolChange={handleToolChange}
              onColorPickerToggle={handleColorPickerToggle}
              onLineWidthToggle={handleLineWidthToggle}
              onShapeToolsToggle={handleShapeToolsToggle}
              drawingColor={drawingOptions.color}
            />
  
            {showColorPicker && (
              <div
                className="absolute z-10"
                style={{ left: `${colorPickerPosition.x}px`, top: `${colorPickerPosition.y}px` }}
              >
                <ColorPicker
                  selectedColor={drawingOptions.color}
                  onColorChange={handleColorChange}
                  onOpacityChange={handleOpacityChange}
                  opacity={drawingOptions.opacity}
                />
              </div>
            )}
  
            {showLineWidthControl && (
              <div
                className="absolute z-10"
                style={{ left: `${lineWidthPosition.x}px`, top: `${lineWidthPosition.y}px` }}
              >
                <LineWidthControl width={drawingOptions.width} onWidthChange={handleWidthChange} />
              </div>
            )}
  
            {showShapeTools && (
              <div
                className="absolute z-10"
                style={{ left: `${shapeToolsPosition.x}px`, top: `${shapeToolsPosition.y}px` }}
              >
                <ShapeTools activeTool={tool} onToolChange={handleToolChange} />
              </div>
            )}
          </div>
  
          <CanvasControls
            onUndo={handleUndo}
            onRedo={handleRedo}
            onClear={handleClear}
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
            onResetZoom={handleResetZoom}
            canUndo={history.length > 0}
            canRedo={redoStack.length > 0}
            zoomLevel={Math.round(scale * 100)}
          />
  
          <FileControls onSave={handleSave} onImport={handleImport} />
        </div>
  
        {/* Canvas container */}
        <div
          ref={containerRef}
          className={cn(
            "relative flex-grow overflow-hidden",
            "bg-white dark:bg-gray-800",
            isPanning ? "cursor-grabbing" : tool === "pan" ? "cursor-grab" : "cursor-crosshair",
          )}
        >
          <canvas ref={canvasRef} className="touch-none absolute top-0 left-0 w-full h-full" />
          <canvas
            ref={tempCanvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={endDrawing}
            onMouseLeave={endDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={endDrawing}
            className="touch-none absolute top-0 left-0 w-full h-full"
          />
  
          {/* Collaborative users indicator */}
          {/* <div className="absolute top-4 right-4">
            <UserList users={users} />
          </div> */}
        </div>
      </div>
    )
}

export default Whiteboard
