"use client"

import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/tremor/tremor-dialog'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { FileInput, FileUploader, FileUploaderContent, FileUploaderItem } from '@/components/ui/file-upload'
import { Input } from '@/components/ui/input'
import { AlertCircle, Check, Copy, Download, FileSpreadsheet, FileText, Search, UploadCloud } from 'lucide-react'
import { toastSuccess, ToastWarning } from '@/utils/toast.utils'
import { bulkCreateQuestions } from '@/services/questions.services'
import { QUERY_KEYS } from '../utils/constants'

// Must match the columns the backend expects (order is used for the template).
const CSV_HEADERS = [
  "question_type",
  "question_text",
  "difficulty_level",
  "marks",
  "time_limit",
  "topics",
  "option_1",
  "option_2",
  "option_3",
  "option_4",
  "option_5",
  "option_6",
  "correct_options",
  "answers",
  "solution_text",
  "hint",
]

// Documentation shown in the format guide table.
const CSV_COLUMNS = [
  { name: "question_type", req: "Required", tone: "req", format: "mcq or fill_in_blank", notes: "The kind of question." },
  { name: "question_text", req: "Required", tone: "req", format: "Text (max 255 chars)", notes: "The question itself." },
  { name: "difficulty_level", req: "Optional", tone: "opt", format: "easy / moderate / hard", notes: "Defaults to moderate if left empty." },
  { name: "marks", req: "Required", tone: "req", format: "Whole number, 1 or more", notes: "Marks awarded for the question." },
  { name: "time_limit", req: "Optional", tone: "opt", format: "Whole number (seconds)", notes: "Per-question countdown." },
  { name: "topics", req: "Required", tone: "req", format: "Topic names separated by |", notes: "Each topic must already exist under the Topics tab." },
  { name: "option_1 … option_6", req: "MCQ only", tone: "mcq", format: "Text", notes: "At least 2 for MCQ. Leave empty for fill-in-blank." },
  { name: "correct_options", req: "MCQ only", tone: "mcq", format: "Option numbers separated by | (e.g. 1|3)", notes: "Which option columns are correct." },
  { name: "answers", req: "Fill only", tone: "fill", format: "Answers separated by |", notes: "In blank order. Leave empty for MCQ." },
  { name: "solution_text", req: "Optional", tone: "opt", format: "Text", notes: "Optional worked solution." },
  { name: "hint", req: "Optional", tone: "opt", format: "Text (max 255 chars)", notes: "Optional hint for students." },
]

const toneClasses = {
  req: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400",
  opt: "bg-muted text-muted-foreground",
  mcq: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
  fill: "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-400",
}

// Quote a CSV cell only when it contains a comma, quote or newline.
const toCsvCell = (value) => {
  const text = String(value ?? "")
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`
  }
  return text
}

const toCsvRow = (cells) => cells.map(toCsvCell).join(",")

const BulkUploadQuestionsDialog = ({ currentPaperId, isOpen, onHide, topicOptions = [] }) => {

  const queryClient = useQueryClient()
  const [files, setFiles] = useState([])
  const [topicSearch, setTopicSearch] = useState("")
  const [copiedValue, setCopiedValue] = useState(null)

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
    mutation.reset()
    onHide()
  }

  const handleImport = () => {
    const file = files?.[0]
    if (!file) {
      ToastWarning("Please choose a CSV file to upload")
      return
    }
    const formData = new FormData()
    formData.append("file", file)
    mutation.mutate({ paperId: currentPaperId, body: formData })
  }

  const downloadTemplate = () => {
    const sampleTopic = topicOptions?.[0]?.label || "Addition"
    const sampleTopicsFill = topicOptions?.length >= 2
      ? `${topicOptions[0].label}|${topicOptions[1].label}`
      : (topicOptions?.[0]?.label || "Geography|Capitals")

    const exampleMcq = [
      "mcq", "What is 2 + 2?", "easy", "1", "30", sampleTopic,
      "3", "4", "5", "6", "", "",
      "2", "", "2 + 2 = 4", "Add the two numbers together.",
    ]
    const exampleFill = [
      "fill_in_blank", "The capital of France is ____.", "moderate", "2", "45", sampleTopicsFill,
      "", "", "", "", "", "",
      "", "Paris", "Paris is the capital of France.", "It starts with the letter P.",
    ]

    const csv = [toCsvRow(CSV_HEADERS), toCsvRow(exampleMcq), toCsvRow(exampleFill)].join("\r\n")
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement("a")
    anchor.href = url
    anchor.download = "questions-template.csv"
    document.body.appendChild(anchor)
    anchor.click()
    document.body.removeChild(anchor)
    URL.revokeObjectURL(url)
  }

  const errorList = Array.isArray(mutation.error?.errors) ? mutation.error.errors : []

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent size="4xl" stopOutsideClick={true} aria-describedby={undefined}>
        <DialogHeader className='flex-row items-center gap-2 justify-between p-4 border-b'>
          <DialogTitle className="flex items-center gap-2">
            <FileSpreadsheet size={20} className="text-blue-primary" />
            Bulk Upload Questions (CSV)
          </DialogTitle>
        </DialogHeader>

        <div className="py-4 px-6 w-full max-h-[75vh] overflow-y-auto space-y-5">

          {/* Intro */}
          <div className="text-sm text-muted-foreground space-y-1">
            <p className="mb-0">
              Import many questions at once instead of adding them one by one. Upload a <span className="font-semibold text-foreground">.csv</span> file
              that matches the format below. The whole file is checked first — if anything is wrong,
              <span className="font-semibold text-foreground"> nothing is saved</span> and you'll see exactly what to fix.
            </p>
            <p className="mb-0">
              Note: CSV import is for <span className="font-medium text-foreground">text-based</span> questions. For image questions, options or
              solutions, use “Add Question”.
            </p>
          </div>

          {/* Steps + template download */}
          <div className="rounded-lg border bg-muted/40 p-4 space-y-3">
            <ol className="text-sm text-muted-foreground list-decimal list-inside space-y-1">
              <li>Download the template (it includes two example rows).</li>
              <li>Fill in one question per row and delete the example rows.</li>
              <li>Upload the file below and click <span className="font-medium text-foreground">Import Questions</span>.</li>
            </ol>
            <Button type="button" variant="outline" onClick={downloadTemplate}>
              <Download size={16} /> Download CSV Template
            </Button>
          </div>

          {/* Format guide */}
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-foreground mb-0">Required format</h4>
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-muted text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 font-medium whitespace-nowrap">Column</th>
                    <th className="px-3 py-2 font-medium whitespace-nowrap">Required</th>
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
            <h4 className="text-sm font-semibold text-foreground mb-0">Upload your CSV</h4>
            <FileUploader
              value={files}
              onValueChange={setFiles}
              reSelect={true}
              dropzoneOptions={{
                accept: {
                  "text/csv": [".csv"],
                  "application/vnd.ms-excel": [".csv"],
                },
                maxFiles: 1,
                maxSize: 5 * 1024 * 1024, // 5MB
                multiple: false,
              }}
            >
              <FileInput className="relative flex flex-col items-center justify-center w-full py-6 border-2 border-dashed rounded-lg cursor-pointer bg-muted/40 hover:bg-muted/70 transition-colors">
                <div className="text-center">
                  <div className="p-2 rounded-md max-w-min mx-auto text-muted-foreground">
                    <UploadCloud size={22} />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground mb-0">
                    <span className="font-semibold text-foreground">Drag &apos;n&apos; drop your CSV here</span>
                  </p>
                  <p className="text-xs text-muted-foreground mb-0">Click to browse (.csv only, up to 5MB)</p>
                </div>
              </FileInput>
              {files?.length > 0 && (
                <FileUploaderContent>
                  {files.map((file, index) => (
                    <FileUploaderItem key={index} index={index} className="h-8 pl-2">
                      <FileText size={14} className="shrink-0" />
                      <span className="truncate text-sm">{file.name}</span>
                    </FileUploaderItem>
                  ))}
                </FileUploaderContent>
              )}
            </FileUploader>
          </div>

          {/* Error report */}
          {mutation.isError && (
            <div className="rounded-lg border border-red-200 bg-red-50 dark:border-red-500/30 dark:bg-red-500/10 p-4 space-y-2">
              <div className="flex items-start gap-2 text-red-700 dark:text-red-400">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <p className="text-sm font-medium mb-0">
                  {mutation.error?.message || "Import failed. No questions were saved."}
                </p>
              </div>
              {errorList.length > 0 && (
                <div className="max-h-56 overflow-y-auto rounded-md border border-red-100 bg-background dark:border-red-500/20">
                  <ul className="divide-y divide-red-50 dark:divide-red-500/10 text-sm">
                    {errorList.map((item, index) => (
                      <li key={index} className="px-3 py-2 flex gap-2">
                        {item?.row != null && (
                          <span className="shrink-0 font-medium text-red-600 dark:text-red-400 whitespace-nowrap">Row {item.row}:</span>
                        )}
                        <span className="text-foreground">{item?.message}</span>
                      </li>
                    ))}
                  </ul>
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
            loadingText="Importing..."
          >
            <UploadCloud size={16} /> Import Questions
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default BulkUploadQuestionsDialog
