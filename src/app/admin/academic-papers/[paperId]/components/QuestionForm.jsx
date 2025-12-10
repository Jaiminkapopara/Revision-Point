"use client"

import { useEffect, useMemo, useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useFieldArray, useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/tremor/tremor-dialog';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { TextareaAutosize } from '@/components/ui/textarea-autosize';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { DIFFICULTY_LEVEL_OPTIONS, PAPER_TYPES_OBJECT, PAPER_TYPE_OPTIONS, QUESTION_TYPES_OPTIONS, STATUS_OPTIONS, YES_NO_OPTIONS } from '@/utils/constants/common-constants';
import { QUERY_KEYS } from '../utils/constants';
import { QUERY_KEYS as TOPIC_QUERY_KEYS } from '../../../topics/utils/constants';
import { Button } from '@/components/ui/button';
import { toastError, toastSuccess } from '@/utils/toast.utils';
import { createEducationBoard, getEducationBoardById, updateEducationBoard } from '@/services/educationBoards.services';
import { createAcademicPaper, getAcademicPaperById, updateAcademicPaper } from '@/services/academicPapers.services';
import { FileInput, FileUploader, FileUploaderContent, FileUploaderItem } from '@/components/ui/file-upload';
import { Plus, UploadCloud, X } from 'lucide-react';
import Image from 'next/image';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import QuestionCard from '@/components/QuestionCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import ReactSelect from '@/components/ui/react-select/react-select';
import { getAllQuestionTopics } from '@/services/questionTopics.services'
import { Switch } from '@/components/ui/switch';
import { createQuestion, updateQuestion } from '@/services/questions.services';

const schema = z.object({
  questionFormat: z.enum(["text", "image"]),
  questionType: z.enum(["mcq", "fill_in_blank"]),
  questionText: z.string().optional(),
  questionImage: z.custom(),
  options: z
    .array(
      z.object({
        format: z.enum(["text", "image"]),
        text: z.string().optional(),
        image: z.custom(),
        isCorrect: z.boolean().default(false),
        sequenceNumber: z.number().nonnegative()
      }),
    ),
  fillInBlanks: z
    .array(
      z.object({
        text: z.string().optional(),
        sequenceNumber: z.number().nonnegative(),
      }),
    ),
  // equation: z.custom(),
  hint: z.string().min(1, "Hint is required"),
  solutionImage: z.custom(),
  solutionText: z.string(), 
  topics: z.array(z.string()).min(1, "At least one topic is required"),
  timeLimit: z.number().min(0).min(1, "Time Limit is required"),
  questionLevel: z.string().min(1, "question level is required"),
  marks: z.string().min(0).min(1, "Marks is required")
})

const defaultValues = {
  questionFormat: "text",
  questionType: "mcq",
  questionText: "",
  questionImage: "",
  options: [],
  fillInBlanks: [],
  // equation: "",
  hint: "",
  solutionImage: "",
  solutionText: "",
  topics: [],
  timeLimit: 10,
  questionLevel: "moderate",
  marks: 0,
  status: 'active'
}

const QuestionForm = ({ currentPaperId, isOpen, onHide, isEdit, selectedData, paperType }) => {

  const queryClient = useQueryClient();

  const [preview, setPreview] = useState(false)

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: defaultValues,
  });

  // Setup field array for dynamic options
  const { fields: optionFields, append: optionAppend, remove: optionRemove } = useFieldArray({
    control: form.control,
    name: "options",
  })

  const { fields: fillFields, append: fillAppend, remove: fillRemove } = useFieldArray({
    control: form.control,
    name: "fillInBlanks",
  })

  const { data: topics, isLoading: topicsLoading, error: topicsError } = useQuery({
    queryKey: TOPIC_QUERY_KEYS.TOPICS,
    queryFn: getAllQuestionTopics
  })

  useEffect(() => {
    if (topicsError) {
      toastError('Error while fetching topics', topicsError)
    }
  }, [topicsError])

  const topicOptions = useMemo(() => {
    if (topics?.data?.result) {
      return topics.data.result.map((option) => {
        return ({ label: option.topic_name, value: option.topic_id })
      })
    } else {
      return []
    }
  }, [topics])

  // Add a new option
  const addOption = () => {
    if (optionFields.length < 6) {
      optionAppend({ format: "text", text: "", isCorrect: false, sequenceNumber: optionFields.length + 1 })
    }
  }

  // Remove an option
  const removeOption = (index) => {
    if (optionFields.length > 2) {
      optionRemove(index)
    }
  }

  // Add a new fill in blank 
  const addFillInBlank = () => {
    if (fillFields.length < 6) {
      fillAppend({ text: "", sequenceNumber: Number(fillFields.length + 1) })
    }
  }

  // Remove an fill in blank
  const removeFillInBlank = (index) => {
    if (fillFields.length > 1) {
      fillRemove(index)
    }
  }

  // Reset the form and go back to editing
  const handleEditAgain = () => {
    setPreview(false)
  }

  const handleModalClose = () => {
    form.reset(defaultValues);
    onHide();
  }

  const createQuestionMutation = useMutation({
    mutationFn: createQuestion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.QUESTIONS(currentPaperId) });
      toastSuccess("Question created successfully");
      handleModalClose();
    },
    onError: (error) => {
      toastError(`Error creating question`, error);
    }
  });

  const updateQuestionMutation = useMutation({
    mutationFn: updateQuestion,
    onSuccess: () => {
      // queryClient.invalidateQueries({ queryKey: QUERY_KEYS.QUESTIONS(currentPaperId) });
      toastSuccess("Question updated successfully");
      handleModalClose();
    },
    onError: (error) => {
      toastError(`Error updating question`, error);
    }
  });

  const handleBack = () => {
    setPreview(false)
  }

  const handlePreview = (data) => {
    setPreview(true)
  }

  const handleFormSubmit = (data) => {
    const formData = new FormData()
    formData.append("paperId", currentPaperId)
    Object.keys(data).forEach((key) => {
      if (key === "fillInBlanks" || key === "options" || key === "topics") {
        formData.append(key, JSON.stringify(data[key]));
      } else if (Array.isArray(data[key]) && data[key][0] instanceof File) {
        formData.append(key, data[key][0]); // ✅ Extract first file from array
      } else {
        formData.append(key, data[key]);
      }
    });

    // for option's image
    data?.options?.forEach((option) => {
      const attachmentFile = option.image?.[0] instanceof File ? option.image[0] : null;
      if (attachmentFile) {
        formData.append(`option-image-${option.sequenceNumber}`, attachmentFile)
      }
    })

    if (isEdit) {
      updateQuestionMutation.mutate({ questionId: selectedData?.paper_id, body: formData });
    }
    else {
      createQuestionMutation.mutate({ body: formData });
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleModalClose} >
      <DialogContent
        size="4xl"
        stopOutsideClick={true}
        aria-describedby={undefined}
      >
        <DialogHeader className='flex-row justify-between p-4 border-b'>
          <DialogTitle>{isEdit ? "Edit Question" : "Create Question"}</DialogTitle>
        </DialogHeader>
        <div className="py-4 px-8 w-full h-full">
          {!preview ? (
            <Form {...form}>
              <form className="space-y-8">
                {/* Question Section */}
                <Card>
                  <CardHeader>
                    <CardTitle>Question</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormField
                      control={form.control}
                      name="questionFormat"
                      render={({ field }) => (
                        <FormItem >
                          <FormLabel required>Question Format</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={(value) => {
                                field.onChange(value)
                                form.setValue("questionImage", "")
                                form.setValue("questionText", "")
                              }}
                              defaultValue={field.value}
                              className="flex flex-row space-x-4"
                            >
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="text" id="question-text" />
                                <Label htmlFor="question-text">Text</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="image" id="question-image" />
                                <Label htmlFor="question-image">Image</Label>
                              </div>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="questionType"
                      render={({ field }) => (
                        <FormItem className="col-span-2">
                          <FormLabel required>Question Type</FormLabel>
                          <FormControl>
                            <Select onValueChange={(value) => {
                              field.onChange(value)
                              form.setValue("options", [])
                              form.setValue("fillInBlanks", [])
                            }} value={field.value} >
                              <FormControl>
                                <SelectTrigger variant='ringShadow'>
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {QUESTION_TYPES_OPTIONS.map((option) => (
                                  <SelectItem
                                    key={option.value}
                                    value={option.value}
                                  >
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {form.watch("questionFormat") === "text" ? (
                      <FormField
                        control={form.control}
                        name="questionText"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel required>Question Text</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Enter your question here..." className="min-h-[100px]" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    ) : (
                      <FormField
                        control={form.control}
                        name="questionImage"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel required>Question Image</FormLabel>
                            <FormControl>
                              <FileUploader
                                value={field.value}
                                onValueChange={field.onChange}
                                reSelect={true}
                                dropzoneOptions={{
                                  accept: { "image/*": [] },
                                  maxFiles: 5,
                                  maxSize: 1024 * 1024 * 20, // 20MB
                                  multiple: false,
                                }}
                              >
                                <FormControl>
                                  <FileInput className="relative flex flex-col items-center justify-center w-full py-4 border-2  border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 ">
                                    <div className="text-center">
                                      <div className="p-2 rounded-md max-w-min mx-auto">
                                        <UploadCloud size={20} />
                                      </div>

                                      <p className="mt-2 text-sm text-gray-600 mb-0">
                                        <span className="font-semibold">Drag &apos;n&apos; drop file here</span>
                                      </p>
                                      <p className="text-xs text-gray-500 mb-0">
                                        Click to upload files &#40;files should be under 20 MB &#41;
                                      </p>
                                    </div>
                                  </FileInput>
                                </FormControl>
                                {field.value && field.value.length > 0 && (
                                  <FileUploaderContent className="w-fit flex items-center justify-center flex-row gap-2">
                                    {field.value.map((file, i) => (
                                      <FileUploaderItem
                                        key={i}
                                        index={i}
                                        aria-roledescription={`file ${i + 1} containing ${file.name}`}
                                        className="p-0 size-20 text-center"
                                      >
                                        <Image
                                          src={URL.createObjectURL(file)}
                                          alt={file.name}
                                          className="object-cover rounded-md"
                                          fill
                                        />
                                      </FileUploaderItem>
                                    ))}
                                  </FileUploaderContent>
                                )}
                              </FileUploader>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                  </CardContent>
                </Card>

                {/* Options Section */}
                {form.watch("questionType") === "mcq" && <Card>
                  <CardHeader>
                    <CardTitle>Answer Options</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {optionFields.map((field, index) => (
                      <div key={field.id} className="space-y-4 p-4 border rounded-md relative">
                        <div className="absolute right-2 top-2 flex gap-2">
                          <div className="flex items-center space-x-2">
                            <FormField
                              control={form.control}
                              name={`options.${index}.isCorrect`}
                              render={({ field }) => (
                                <FormItem className="flex gap-2">
                                  <FormLabel>Correct</FormLabel>
                                  <FormControl>
                                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                          {optionFields.length > 2 && (
                            <Button type="button" variant="ghost" size="icon" onClick={() => removeOption(index)}>
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>

                        <FormField
                          control={form.control}
                          name={`options.${index}.format`}
                          render={({ field }) => (
                            <FormItem >
                              <FormLabel required>Option {String.fromCharCode(65 + index)} Type</FormLabel>
                              <FormControl>
                                <RadioGroup
                                  onValueChange={(value) => {
                                    field.onChange(value)
                                    form.setValue(`options.${index}.image`, "")
                                    form.setValue(`options.${index}.text`, "")
                                  }}
                                  defaultValue={field.value}
                                  className="flex flex-row space-x-4"
                                >
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="text" id={`option-text-${index}`} />
                                    <Label htmlFor={`option-text-${index}`}>Text</Label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="image" id={`option-image-${index}`} />
                                    <Label htmlFor={`option-image-${index}`}>Image</Label>
                                  </div>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        {form.watch(`options.${index}.format`) === "text" ? (
                          <FormField
                            control={form.control}
                            name={`options.${index}.text`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel required>Option {String.fromCharCode(65 + index)} Text</FormLabel>
                                <FormControl>
                                  <Input placeholder={`Enter option ${String.fromCharCode(65 + index)}`} {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        ) : (
                          <FormField
                            control={form.control}
                            name={`options.${index}.image`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel required>Option {String.fromCharCode(65 + index)} Image</FormLabel>
                                <FormControl>
                                  <FileUploader
                                    value={field.value}
                                    onValueChange={field.onChange}
                                    reSelect={true}
                                    dropzoneOptions={{
                                      accept: { "image/*": [] },
                                      maxFiles: 5,
                                      maxSize: 1024 * 1024 * 20, // 20MB
                                      multiple: false,
                                    }}
                                  >
                                    <FormControl>
                                      <FileInput className="relative flex flex-col items-center justify-center w-full py-4 border-2  border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 ">
                                        <div className="text-center">
                                          <div className="p-2 rounded-md max-w-min mx-auto">
                                            <UploadCloud size={20} />
                                          </div>

                                          <p className="mt-2 text-sm text-gray-600 mb-0">
                                            <span className="font-semibold">Drag &apos;n&apos; drop file here</span>
                                          </p>
                                          <p className="text-xs text-gray-500 mb-0">
                                            Click to upload files &#40;files should be under 20 MB &#41;
                                          </p>
                                        </div>
                                      </FileInput>
                                    </FormControl>
                                    {field.value && field.value.length > 0 && (
                                      <FileUploaderContent className="w-fit flex items-center justify-center flex-row gap-2">
                                        {field.value.map((file, i) => (
                                          <FileUploaderItem
                                            key={i}
                                            index={i}
                                            aria-roledescription={`file ${i + 1} containing ${file.name}`}
                                            className="p-0 size-20 text-center"
                                          >
                                            <Image
                                              src={URL.createObjectURL(file)}
                                              alt={file.name}
                                              className="object-cover rounded-md"
                                              fill
                                            />
                                          </FileUploaderItem>
                                        ))}
                                      </FileUploaderContent>
                                    )}
                                  </FileUploader>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        )}
                      </div>
                    ))}
                    {optionFields.length < 6 && (
                      <Button type="button" variant="outline" onClick={addOption} className="w-full">
                        <Plus className="mr-2 h-4 w-4" /> Add Option
                      </Button>
                    )}
                  </CardContent>
                </Card>}

                {/* Fill Section */}
                {form.watch("questionType") === "fill_in_blank" && <Card>
                  <CardHeader>
                    <CardTitle>Fill In Blank</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {fillFields.map((field, index) => (
                      <div key={field.id} className="p-4 border rounded-md relative flex gap-4 ">
                        <FormField
                          control={form.control}
                          name={`fillInBlanks.${index}.sequenceNumber`}
                          render={({ field }) => (
                            <FormItem >
                              {/* <FormLabel>Fill Sequence {index+1}</FormLabel> */}
                              <FormControl>
                                <Input className="w-10" placeholder="Seq" {...field} readOnly value={index + 1} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name={`fillInBlanks.${index}.text`}
                          render={({ field }) => (
                            <FormItem className="w-full">
                              {/*<FormLabel>Fill {index+1} Text</FormLabel> */}
                              <FormControl>
                                <Input placeholder={`Enter fill ${index + 1}`} {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="">
                          {fillFields.length > 1 && (
                            <Button type="button" variant="ghost" size="icon" onClick={() => removeFillInBlank(index)}>
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                    {fillFields.length < 6 && (
                      <Button type="button" variant="outline" onClick={addFillInBlank} disabled={fillFields.length >= 1 && paperType !== PAPER_TYPES_OBJECT.past_paper} className="w-full">
                        <Plus className="mr-2 h-4 w-4" /> Add Fill In Blank
                      </Button>
                    )}
                  </CardContent>
                </Card>}

                {/* Equation Section */}
                {/* <Card>
                  <CardHeader>
                    <CardTitle>Equation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FormField
                      control={form.control}
                      name="equation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel required>Mathematical Expression</FormLabel>
                          <FileUploader
                            value={field.value}
                            onValueChange={field.onChange}
                            reSelect={true}
                            dropzoneOptions={{
                              accept: { "image/*": [] },
                              maxFiles: 5,
                              maxSize: 1024 * 1024 * 20, // 20MB
                              multiple: false,
                            }}
                          >
                            <FormControl>
                              <FileInput className="relative flex flex-col items-center justify-center w-full py-4 border-2  border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 ">
                                <div className="text-center">
                                  <div className="p-2 rounded-md max-w-min mx-auto">
                                    <UploadCloud size={20} />
                                  </div>

                                  <p className="mt-2 text-sm text-gray-600 mb-0">
                                    <span className="font-semibold">Drag &apos;n&apos; drop file here</span>
                                  </p>
                                  <p className="text-xs text-gray-500 mb-0">
                                    Click to upload files &#40;files should be under 20 MB &#41;
                                  </p>
                                </div>
                              </FileInput>
                            </FormControl>
                            {field.value && field.value.length > 0 && (
                              <FileUploaderContent className="w-fit flex items-center justify-center flex-row gap-2">
                                {field.value.map((file, i) => (
                                  <FileUploaderItem
                                    key={i}
                                    index={i}
                                    aria-roledescription={`file ${i + 1} containing ${file.name}`}
                                    className="p-0 size-20 text-center"
                                  >
                                    <Image
                                      src={URL.createObjectURL(file)}
                                      alt={file.name}
                                      className="object-cover rounded-md"
                                      fill
                                    />
                                  </FileUploaderItem>
                                ))}
                              </FileUploaderContent>
                            )}
                          </FileUploader>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card> */}

                {/* Solution Section */}
                <Card>
                  <CardHeader>
                    <CardTitle>Solution</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormField
                      control={form.control}
                      name="solutionImage"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel required>Solution Image</FormLabel>
                          <FormControl>
                            <FileUploader
                              value={field.value}
                              onValueChange={field.onChange}
                              reSelect={true}
                              dropzoneOptions={{
                                accept: { "image/*": [] },
                                maxFiles: 5,
                                maxSize: 1024 * 1024 * 20, // 20MB
                                multiple: false,
                              }}
                            >
                              <FormControl>
                                <FileInput className="relative flex flex-col items-center justify-center w-full py-4 border-2  border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 ">
                                  <div className="text-center">
                                    <div className="p-2 rounded-md max-w-min mx-auto">
                                      <UploadCloud size={20} />
                                    </div>

                                    <p className="mt-2 text-sm text-gray-600 mb-0">
                                      <span className="font-semibold">Drag &apos;n&apos; drop file here</span>
                                    </p>
                                    <p className="text-xs text-gray-500 mb-0">
                                      Click to upload files &#40;files should be under 20 MB &#41;
                                    </p>
                                  </div>
                                </FileInput>
                              </FormControl>
                              {field.value && field.value.length > 0 && (
                                <FileUploaderContent className="w-fit flex items-center justify-center flex-row gap-2">
                                  {field.value.map((file, i) => (
                                    <FileUploaderItem
                                      key={i}
                                      index={i}
                                      aria-roledescription={`file ${i + 1} containing ${file.name}`}
                                      className="p-0 size-20 text-center"
                                    >
                                      <Image
                                        src={URL.createObjectURL(file)}
                                        alt={file.name}
                                        className="object-cover rounded-md"
                                        fill
                                      />
                                    </FileUploaderItem>
                                  ))}
                                </FileUploaderContent>
                              )}
                            </FileUploader>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                          control={form.control}
                          name={`solutionText`}
                          render={({ field }) => (
                            <FormItem className="w-full">
                              <FormLabel>Solution Text</FormLabel>
                              <FormControl>
                                <Input placeholder={`Enter Solution Text`} {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                  </CardContent>
                </Card>

                {/* Hint Section */}
                <Card>
                  <CardHeader>
                    <CardTitle>Hints</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FormField
                      control={form.control}
                      name="hint"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel required>Hint</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Enter Hint here..." className="min-h-[100px]" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Question Level Section */}
                <Card>
                  <CardHeader>
                    <CardTitle>Difficulty Level</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <FormField
                      control={form.control}
                      name="questionLevel"
                      render={({ field }) => (
                        <FormItem className="">
                          <FormLabel>Difficulty Level</FormLabel>
                          <FormControl>
                            <Select onValueChange={field.onChange} value={field.value} >
                              <FormControl>
                                <SelectTrigger variant='ringShadow'>
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {DIFFICULTY_LEVEL_OPTIONS.map((option) => (
                                  <SelectItem
                                    key={option.value}
                                    value={option.value}
                                  >
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="marks"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel required>Marks</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter marks here..." {...field} type="number" min="0" max="10" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Topics Section */}
                <Card>
                  <CardHeader>
                    <CardTitle>Topics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FormField
                      control={form.control}
                      name="topics"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel required>Select Topics</FormLabel>
                          <FormControl>
                            <ReactSelect
                              value={topicOptions ? topicOptions.filter((option) => field.value && field.value.includes(option.value)) : []}
                              onChange={(e) => field.onChange(e.map((option) => option.value))}
                              options={topicOptions}
                              placeholder=''
                              isMulti
                              isDisabled={topicsLoading}
                            />
                          </FormControl>
                          <FormDescription>Select one or more topics that relate to this question.</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Timer Section */}
                <Card>
                  <CardHeader>
                    <CardTitle>Timer</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FormField
                      control={form.control}
                      name="timeLimit"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel required>Timer (Seconds)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              min="0"
                              placeholder="10"
                              {...field}
                              onChange={(e) => field.onChange(e.target.valueAsNumber)}
                            />
                          </FormControl>
                          <FormDescription>
                            Set a countdown time limit for this question (in seconds).
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                <div className="flex justify-between space-x-4">
                  <div className='flex gap-2'>
                    <Button type="button" variant="outline" onClick={() => form.reset(defaultValues)}>Reset</Button>
                    <Button type="button" variant="gradient" onClick={form.handleSubmit(handleFormSubmit)} disabled={topicsLoading} isLoading={createQuestionMutation.isPending || updateQuestionMutation.isPending} loadingText="submitting...">Save Question</Button>
                  </div>
                  <Button type="button" onClick={form.handleSubmit(handlePreview)}>Preview Question</Button>
                </div>
              </form>
            </Form>
          ) : (
            <QuestionCard data={form.getValues()} onEdit={handleEditAgain} topicOptions={topicOptions} isPreview onBack={handleBack} />
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default QuestionForm
