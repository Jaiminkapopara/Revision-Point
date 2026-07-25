"use client"

import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/tremor/tremor-dialog'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { FileInput, FileUploader, FileUploaderContent, FileUploaderItem } from '@/components/ui/file-upload'
import { Input } from '@/components/ui/input'
import { AlertCircle, Check, Copy, Download, FileArchive, FileSpreadsheet, FileText, Search, UploadCloud } from 'lucide-react'
import { toastSuccess, ToastWarning } from '@/utils/toast.utils'
import { bulkCreateQuestions } from '@/services/questions.services'
import { QUERY_KEYS } from '../utils/constants'

// Mirrors the backend BULK_IMPORT_LIMITS.MAX_UPLOAD_BYTES (kept in sync manually).
const MAX_UPLOAD_BYTES = 50 * 1024 * 1024

// Documentation shown in the format guide table.
const CSV_COLUMNS = [
  { name: "question_type", req: "Required", tone: "req", format: "mcq or fill_in_blank", notes: "The kind of question." },
  { name: "question_text", req: "Text/Image", tone: "req", format: "Text (max 255 chars)", notes: "Give the question as text OR as an image — not both." },
  { name: "question_image", req: "Text/Image", tone: "img", format: "Image filename", notes: "Filename of an image inside the zip (e.g. diagram1.png)." },
  { name: "difficulty_level", req: "Optional", tone: "opt", format: "easy / moderate / hard", notes: "Defaults to moderate if left empty." },
  { name: "marks", req: "Required", tone: "req", format: "Whole number, 1 or more", notes: "Marks awarded for the question." },
  { name: "time_limit", req: "Optional", tone: "opt", format: "Whole number (seconds)", notes: "Per-question countdown." },
  { name: "topics", req: "Required", tone: "req", format: "Topic names separated by |", notes: "Each topic must already exist under the Topics tab." },
  { name: "option_1 … option_6", req: "MCQ", tone: "mcq", format: "Text", notes: "At least 2 options for MCQ. Leave empty for fill-in-blank." },
  { name: "option_1_image … option_6_image", req: "MCQ", tone: "img", format: "Image filename", notes: "Image option. Each slot is text OR image, not both." },
  { name: "correct_options", req: "MCQ", tone: "mcq", format: "Option numbers separated by | (e.g. 1|3)", notes: "Which option slots are correct (image options allowed)." },
  { name: "answers", req: "Fill only", tone: "fill", format: "Answers separated by |", notes: "In blank order. Leave empty for MCQ." },
  { name: "solution_text", req: "Optional", tone: "opt", format: "Text", notes: "Optional worked solution (text and/or image)." },
  { name: "solution_image", req: "Optional", tone: "img", format: "Image filename", notes: "Optional solution image inside the zip." },
  { name: "hint", req: "Optional", tone: "opt", format: "Text (max 255 chars)", notes: "Optional hint for students." },
]

const toneClasses = {
  req: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400",
  opt: "bg-muted text-muted-foreground",
  mcq: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
  fill: "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-400",
  img: "bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-400",
}

const formatBytes = (bytes) => {
  if (!bytes) return "0 B"
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

const isZipFile = (file) => !!file && (/\.zip$/i.test(file.name) || file.type === "application/zip" || file.type === "application/x-zip-compressed")

const BulkUploadQuestionsDialog = ({ currentPaperId, isOpen, onHide, topicOptions = [] }) => {

  const queryClient = useQueryClient()
  const [files, setFiles] = useState([])
  const [topicSearch, setTopicSearch] = useState("")
  const [copiedValue, setCopiedValue] = useState(null)
  const [progress, setProgress] = useState(0)

  const filteredTopics = topicOptions.filter((topic) =>
    topic.label.toLowerCase().includes(topicSearch.trim().toLowerCase())
  )

  const copyTopic = async (topic) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(topic.label)
      } else {
        // Fallback for browsers / insecure contexts without the async clipboard API.
        const textarea = document.createElement("textarea")
        textarea.value = topic.label
        textarea.style.position = "fixed"
        textarea.style.opacity = "0"
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand("copy")
        document.body.removeChild(textarea)
      }
      setCopiedValue(topic.value)
      setTimeout(() => setCopiedValue((current) => (current === topic.value ? null : current)), 1200)
    } catch (error) {
      ToastWarning("Couldn't copy — please copy the topic name manually")
    }
  }

  const mutation = useMutation({
    mutationFn: bulkCreateQuestions,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.QUESTIONS(currentPaperId) })
      toastSuccess(response?.data?.message || "Questions imported successfully")
      handleClose()
    },
    // Errors are rendered inline from mutation.error, so no toast needed here.
  })

  const handleClose = () => {
    setFiles([])
    setTopicSearch("")
    setCopiedValue(null)
    setProgress(0)
    mutation.reset()
    onHide()
  }

  // Don't allow closing (X / Esc / outside) while an import is in flight.
  const handleOpenChange = (open) => {
    if (!open) {
      if (mutation.isPending) return
      handleClose()
    }
  }

  const handleImport = () => {
    const file = files?.[0]
    if (!file) {
      ToastWarning("Please choose a .csv or .zip file to upload")
      return
    }
    setProgress(0)
    const formData = new FormData()
    formData.append("file", file)
    mutation.mutate({
      paperId: currentPaperId,
      body: formData,
      onUploadProgress: (event) => {
        if (event?.total) setProgress(Math.round((event.loaded / event.total) * 100))
      },
    })
  }

  const errorList = Array.isArray(mutation.error?.errors) ? mutation.error.errors : []
  const fileErrors = errorList.filter((e) => e?.scope === "file" || e?.row == null)
  const rowErrors = errorList.filter((e) => e?.scope === "row" && e?.row != null)
  const selectedFile = files?.[0]
  // Once bytes are fully uploaded the server is validating/saving.
  const isProcessing = mutation.isPending && progress >= 100

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent size="4xl" stopOutsideClick={true} aria-describedby={undefined}>
        <DialogHeader className='flex-row items-center gap-2 justify-between p-4 border-b'>
          <DialogTitle className="flex items-center gap-2">
            <FileSpreadsheet size={20} className="text-blue-primary" />
            Bulk Upload Questions
          </DialogTitle>
        </DialogHeader>

        <div className="py-4 px-6 w-full max-h-[75vh] overflow-y-auto space-y-5">

          {/* Intro */}
          <div className="text-sm text-muted-foreground space-y-1">
            <p className="mb-0">
              Import many questions at once instead of adding them one by one. The whole file is checked first —
              if anything is wrong, <span className="font-semibold text-foreground">nothing is saved</span> and you'll see exactly what to fix.
            </p>
            <p className="mb-0">
              Upload a <span className="font-semibold text-foreground">.csv</span> for text-only questions, or a
              <span className="font-semibold text-foreground"> .zip</span> (a CSV plus your image files) to include images.
            </p>
          </div>

          {/* Steps + downloads */}
          <div className="rounded-lg border bg-muted/40 p-4 space-y-3">
            <ol className="text-sm text-muted-foreground list-decimal list-inside space-y-1">
              <li>Download a starting file below.</li>
              <li>Fill in one question per row and delete the example rows.</li>
              <li>For images, put each image's <span className="font-medium text-foreground">filename</span> in an image column and add the image files to the zip.</li>
              <li>Upload the file and click <span className="font-medium text-foreground">Import Questions</span>.</li>
            </ol>
            <div className="flex flex-wrap gap-2">
              <Button asChild type="button" variant="outline">
                <a href="/bulk-import-template.csv" download>
                  <FileText size={16} /> CSV template (text only)
                </a>
              </Button>
              <Button asChild type="button" variant="outline">
                <a href="/bulk-import-sample.zip" download>
                  <FileArchive size={16} /> Sample ZIP (with images)
                </a>
              </Button>
            </div>
          </div>

          {/* How images work */}
          <div className="rounded-lg border border-teal-200 bg-teal-50/60 dark:border-teal-500/25 dark:bg-teal-500/10 p-3 text-sm text-muted-foreground">
            <p className="mb-1 font-semibold text-foreground">Adding images</p>
            <p className="mb-0">
              Put the image <span className="font-medium text-foreground">filename</span> (e.g. <span className="font-mono text-foreground">diagram1.png</span>) in the relevant
              image column, and include that file anywhere inside the <span className="font-medium text-foreground">.zip</span>. Supported: PNG, JPG, GIF, WEBP (max 5MB each).
              Filenames must be unique, and each question or option is <span className="font-medium text-foreground">either text or image</span>, not both.
            </p>
          </div>

          {/* Format guide */}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-foreground mb-0">Columns</h4>
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-muted text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 font-medium whitespace-nowrap">Column</th>
                    <th className="px-3 py-2 font-medium whitespace-nowrap">Use</th>
                    <th className="px-3 py-2 font-medium whitespace-nowrap">Format</th>
                    <th className="px-3 py-2 font-medium">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {CSV_COLUMNS.map((col) => (
                    <tr key={col.name} className="border-t align-top">
                      <td className="px-3 py-2 font-mono text-xs text-foreground whitespace-nowrap">{col.name}</td>
                      <td className="px-3 py-2 whitespace-nowrap">
                        <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${toneClasses[col.tone]}`}>
                          {col.req}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-foreground/80 whitespace-nowrap">{col.format}</td>
                      <td className="px-3 py-2 text-muted-foreground">{col.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground mb-0">
              Use the pipe character <span className="font-mono text-foreground">|</span> to separate multiple topics, correct options, or answers.
            </p>
          </div>

          {/* Available topics */}
          {topicOptions?.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-foreground mb-0">
                Available topics <span className="font-normal text-muted-foreground">({topicOptions.length})</span>
              </h4>
              <p className="text-xs text-muted-foreground mb-1">
                Click a topic to copy its name, then paste it into the <span className="font-mono text-foreground">topics</span> column.
                Combine multiple with <span className="font-mono text-foreground">|</span>.
              </p>
              {topicOptions.length > 6 && (
                <div className="relative">
                  <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  <Input
                    type="text"
                    value={topicSearch}
                    onChange={(event) => setTopicSearch(event.target.value)}
                    placeholder="Search topics..."
                    className="h-8 pl-8"
                  />
                </div>
              )}
              <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-0.5">
                {filteredTopics.length === 0 ? (
                  <p className="text-xs text-muted-foreground py-1 mb-0">No topics match “{topicSearch}”.</p>
                ) : (
                  filteredTopics.map((topic) => {
                    const isCopied = copiedValue === topic.value
                    return (
                      <button
                        type="button"
                        key={topic.value}
                        onClick={() => copyTopic(topic)}
                        title="Click to copy"
                        aria-label={`Copy topic ${topic.label}`}
                        className={`group inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs cursor-pointer transition-colors ${
                          isCopied
                            ? "bg-green-100 text-green-700 border-green-200 dark:bg-green-500/15 dark:text-green-400 dark:border-green-500/30"
                            : "bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/20 dark:hover:bg-blue-500/20"
                        }`}
                      >
                        {isCopied
                          ? <Check size={12} className="shrink-0" />
                          : <Copy size={12} className="shrink-0 opacity-50 group-hover:opacity-100 transition-opacity" />}
                        {topic.label}
                      </button>
                    )
                  })
                )}
              </div>
            </div>
          )}

          <Separator />

          {/* Upload */}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-foreground mb-0">Upload your file</h4>
            <FileUploader
              value={files}
              onValueChange={setFiles}
              reSelect={true}
              dropzoneOptions={{
                accept: {
                  "text/csv": [".csv"],
                  "application/vnd.ms-excel": [".csv"],
                  "application/zip": [".zip"],
                  "application/x-zip-compressed": [".zip"],
                  "application/octet-stream": [".csv", ".zip"],
                },
                maxFiles: 1,
                maxSize: MAX_UPLOAD_BYTES,
                multiple: false,
              }}
            >
              <FileInput className="relative flex flex-col items-center justify-center w-full py-6 border-2 border-dashed rounded-lg cursor-pointer bg-muted/40 hover:bg-muted/70 transition-colors">
                <div className="text-center">
                  <div className="p-2 rounded-md max-w-min mx-auto text-muted-foreground">
                    <UploadCloud size={22} />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground mb-0">
                    <span className="font-semibold text-foreground">Drag &apos;n&apos; drop your .csv or .zip here</span>
                  </p>
                  <p className="text-xs text-muted-foreground mb-0">Click to browse (.csv or .zip, up to 50MB)</p>
                </div>
              </FileInput>
              {files?.length > 0 && (
                <FileUploaderContent>
                  {files.map((file, index) => (
                    <FileUploaderItem key={index} index={index} className="h-8 pl-2">
                      {isZipFile(file) ? <FileArchive size={14} className="shrink-0" /> : <FileText size={14} className="shrink-0" />}
                      <span className="truncate text-sm">{file.name}</span>
                      <span className="text-xs text-muted-foreground shrink-0">({formatBytes(file.size)})</span>
                    </FileUploaderItem>
                  ))}
                </FileUploaderContent>
              )}
            </FileUploader>
          </div>

          {/* Upload / processing progress */}
          {mutation.isPending && (
            <div className="space-y-1">
              <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-primary to-indigo-600 transition-all duration-200"
                  style={{ width: `${isProcessing ? 100 : progress}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mb-0">
                {isProcessing ? "Processing images and saving…" : `Uploading… ${progress}%`}
              </p>
            </div>
          )}

          {/* Error report */}
          {mutation.isError && (
            <div className="rounded-lg border border-red-200 bg-red-50 dark:border-red-500/30 dark:bg-red-500/10 p-4 space-y-3">
              <div className="flex items-start gap-2 text-red-700 dark:text-red-400">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <p className="text-sm font-medium mb-0">
                  {mutation.error?.message || "Import failed. No questions were saved."}
                </p>
              </div>

              {fileErrors.length > 0 && (
                <ul className="text-sm text-foreground list-disc list-inside space-y-1">
                  {fileErrors.map((item, index) => (
                    <li key={`f-${index}`}>{item?.message}</li>
                  ))}
                </ul>
              )}

              {rowErrors.length > 0 && (
                <div className="space-y-1">
                  <p className="text-xs font-medium text-red-700 dark:text-red-400 mb-0">Problems by row (row numbers match your spreadsheet):</p>
                  <div className="max-h-56 overflow-y-auto rounded-md border border-red-100 bg-background dark:border-red-500/20">
                    <ul className="divide-y divide-red-50 dark:divide-red-500/10 text-sm">
                      {rowErrors.map((item, index) => (
                        <li key={`r-${index}`} className="px-3 py-2 flex gap-2">
                          <span className="shrink-0 font-medium text-red-600 dark:text-red-400 whitespace-nowrap">Row {item.row}:</span>
                          <span className="text-foreground">{item?.message}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 p-4 border-t">
          <Button type="button" variant="outline" onClick={handleClose} disabled={mutation.isPending}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="gradient"
            onClick={handleImport}
            disabled={mutation.isPending || files?.length === 0}
            isLoading={mutation.isPending}
            loadingText={isProcessing ? "Processing…" : "Importing…"}
          >
            <UploadCloud size={16} /> Import Questions
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default BulkUploadQuestionsDialog
