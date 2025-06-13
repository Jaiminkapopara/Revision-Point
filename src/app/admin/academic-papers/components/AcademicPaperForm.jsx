"use client"

import { useEffect, useState } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/tremor/tremor-dialog';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { TextareaAutosize } from '@/components/ui/textarea-autosize';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { DIFFICULTY_LEVEL_OPTIONS, PAPEER_TYPES_OBJECT, STATUS_OPTIONS, YES_NO_OPTIONS } from '@/utils/constants/common-constants';
import { QUERY_KEYS } from '../utils/constants';
import { Button } from '@/components/ui/button';
import { toastError, toastSuccess } from '@/utils/toast.utils';
import { createAcademicPaper, getAcademicPaperById, updateAcademicPaper } from '@/services/academicPapers.services';
import { FileInput, FileUploader, FileUploaderContent, FileUploaderItem } from '@/components/ui/file-upload';
import { UploadCloud } from 'lucide-react';
import Image from 'next/image';
import ReactSelect from '@/components/ui/react-select/react-select';
import { getPaperTypeByGroupId } from '@/services/paperGroups.services';

const defaultValues = {
  paper_title: '',
  paper_description: '',
  board_id: '',
  school_id: '',
  paper_year: null,
  difficulty_level: '',
  duration: null,
  total_marks: null,
  paper_image_path: '',
  is_premium: 1,
  topics: [],
  price: 0,
  status: 'active',
  paper_group_id: null
}

const AcademicPaperForm = ({ isOpen, onHide, isEdit, selectedData, educationBoardOptions, paperGroupsOptions, schoolOptions, topicOptions, isOptionsLoading }) => {

  const queryClient = useQueryClient();
  const [tempPaperType, setTempPaperType] = useState('')

  const schema = yup.object().shape({
    paper_title: yup.string().required("Paper Name is required"),
    paper_description: yup.string().notRequired(),
    board_id: tempPaperType === PAPEER_TYPES_OBJECT.past_paper ? yup.string().required("Board is required") : yup.string().notRequired(),
    school_id: tempPaperType === PAPEER_TYPES_OBJECT.past_paper ? yup.string().required("School is required") : yup.string().notRequired(),
    paper_year: tempPaperType === PAPEER_TYPES_OBJECT.past_paper ? yup.number().required("Year is required") : yup.number().notRequired(),
    difficulty_level: yup.string().required("Difficulty Level is required"),
    duration: yup.number().min(1, "Duration must be greater than 0").required("Duration is required"),
    total_marks: yup.number().min(1, "Total Marks must be greater than 0").required("Total Marks is required"),
    paper_image_path: yup.mixed().notRequired(),
    is_premium: yup.number().required("Is Premium is required"),
    topics: (tempPaperType === PAPEER_TYPES_OBJECT.mock || tempPaperType === PAPEER_TYPES_OBJECT.assessment) ? yup.array().of(yup.string()).min(1, "Topics is required").required("Topics is required") : yup.array().of(yup.string()).notRequired(),
    price: (tempPaperType === PAPEER_TYPES_OBJECT.mock || tempPaperType === PAPEER_TYPES_OBJECT.assessment) ? yup.number().min(0, "Price must be greater than 0").required("Price is required") : yup.number().notRequired(),
    status: yup.string().notRequired(),
    paper_group_id: yup.string().required("Paper Group is required")
  })

  const form = useForm({
    resolver: yupResolver(schema),
    defaultValues: defaultValues,
  });

  const { data: paper, isLoading: isPaperLoading, error: paperError } = useQuery({
    queryKey: QUERY_KEYS.PAPER_BY_ID(selectedData?.paper_id),
    queryFn: () => getAcademicPaperById({ paperId: selectedData?.paper_id }),
    enabled: !!selectedData?.paper_id,
  })

  const { data: paperType, isLoading: paperTypeLoading, error: paperTypeError } = useQuery({
    queryKey: QUERY_KEYS.PAPER_TYPE_BY_GROUP_ID(form.watch('paper_group_id')),
    queryFn: () => getPaperTypeByGroupId({ paperGroupId: form.watch('paper_group_id') }),
    select: (data) => data.data.result,
    enabled: !!form.watch('paper_group_id'),
  })

  useEffect(() => {
    if (paperType) {
      setTempPaperType(paperType)
    }
  }, [paperType])

  useEffect(() => {
    if (paperError) {
      toastError(`Error fetching paper`, paperError);
    }
    if (paperTypeError) {
      toastError(`Error fetching paper type`, paperTypeError);
    }
  }, [paperError, paperTypeError])

  useEffect(() => {
    if (paper?.data?.result) {
      const { paper_image_path, ...rest } = paper?.data?.result
      form.reset(rest);
    }
  }, [paper])

  const handleModalClose = () => {
    form.reset(defaultValues);
    onHide();
  }

  const createPaperMutation = useMutation({
    mutationFn: createAcademicPaper,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PAPERS });
      toastSuccess("Academic Paper created successfully");
      handleModalClose();
    },
    onError: (error) => {
      toastError(`Error creating academic paper`, error);
    }
  });

  const updatePaperMutation = useMutation({
    mutationFn: updateAcademicPaper,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PAPERS });
      toastSuccess("Academic Paper updated successfully");
      handleModalClose();
    },
    onError: (error) => {
      toastError(`Error updating academic paper`, error);
    }
  });

  const handleFormSubmit = (data) => {
    if (isEdit) {
      updatePaperMutation.mutate({ paperId: selectedData?.paper_id, body: data });
    }
    else {
      createPaperMutation.mutate({ body: data });
    }
  }

  const handlePaperGroupChange = (value) => {
    form.setValue('paper_year', null)
    form.setValue('board_id', '')
    form.setValue('school_id', '')
    form.setValue('topics', [])
    form.setValue('price', 0)
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleModalClose} >
      <DialogContent
        size="3xl"
        stopOutsideClick={true}
        aria-describedby={undefined}
      >
        <DialogHeader className='flex-row justify-between p-4 border-b'>
          <DialogTitle>{isEdit ? "Edit Academic Paper" : "Create Academic Paper"}</DialogTitle>
        </DialogHeader>
        <div className="py-4 px-8 w-full h-full">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4 mx-auto">
              <div className='grid grid-cols-2 gap-4 items-center'>
                <FormField
                  control={form.control}
                  name="paper_title"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel required>Academic Paper Name</FormLabel>
                      <FormControl>
                        <Input variant='ringShadow' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="paper_description"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <TextareaAutosize
                          variant='ringShadow'
                          minRows={2}
                          maxRows={20}
                          className='resize-y'
                          onValueChange={field.onChange}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="paper_group_id"
                  render={({ field }) => (
                    <FormItem className="col-span-1">
                      <FormLabel required>Paper Group</FormLabel>
                      <FormControl>
                        <ReactSelect
                          options={paperGroupsOptions}
                          placeholder=""
                          value={paperGroupsOptions ? paperGroupsOptions.find((option) => option.value === field.value) : null}
                          onChange={(e) => {
                            field.onChange(e.value)
                            handlePaperGroupChange(e.value)
                          }}
                          isLoading={isOptionsLoading}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {paperType === PAPEER_TYPES_OBJECT.past_paper && <>
                  <FormField
                    control={form.control}
                    name="board_id"
                    render={({ field }) => (
                      <FormItem className="col-span-1">
                        <FormLabel required>Education Board</FormLabel>
                        <FormControl>
                          <Select onValueChange={field.onChange} value={field.value} >
                            <FormControl>
                              <SelectTrigger variant='ringShadow' isLoading={isOptionsLoading}>
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {educationBoardOptions.map((option) => (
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
                    name="school_id"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel required>School</FormLabel>
                        <FormControl>
                          <ReactSelect
                            value={schoolOptions ? schoolOptions.find((option) => field.value === option.value) : null}
                            onChange={(e) => field.onChange(e.value)}
                            options={schoolOptions}
                            placeholder=''
                            isLoading={isOptionsLoading}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="paper_year"
                    render={({ field }) => (
                      <FormItem className="col-span-1">
                        <FormLabel required>Academic Paper Year</FormLabel>
                        <FormControl>
                          <Input variant='ringShadow' {...field} type="number" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>}

                <FormField
                  control={form.control}
                  name="difficulty_level"
                  render={({ field }) => (
                    <FormItem className="col-span-1">
                      <FormLabel required>Difficulty Level</FormLabel>
                      <FormControl>
                        <Select onValueChange={field.onChange} value={field.value} >
                          <FormControl>
                            <SelectTrigger
                              variant='ringShadow'
                            >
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
                  name="duration"
                  render={({ field }) => (
                    <FormItem className="col-span-1">
                      <FormLabel required>Paper Duration (Seconds)</FormLabel>
                      <FormControl>
                        <Input variant='ringShadow' {...field} type="number" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="total_marks"
                  render={({ field }) => (
                    <FormItem className="col-span-1">
                      <FormLabel required>Paper Total Marks</FormLabel>
                      <FormControl>
                        <Input variant='ringShadow' {...field} type="number" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="is_premium"
                  render={({ field }) => (
                    <FormItem className="col-span-1">
                      <FormLabel required>Paper Premium</FormLabel>
                      <FormControl>
                        <Select onValueChange={field.onChange} value={Number(field.value)} >
                          <FormControl>
                            <SelectTrigger
                              variant='ringShadow'
                            >
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {YES_NO_OPTIONS.map((option) => (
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

                {(paperType === PAPEER_TYPES_OBJECT.assessment || paperType === PAPEER_TYPES_OBJECT.mock) && <>
                  <FormField
                    control={form.control}
                    name="price"
                    render={({ field }) => (
                      <FormItem className="col-span-1">
                        <FormLabel required>Paper Price</FormLabel>
                        <FormControl>
                          <Input variant='ringShadow' {...field} type="number" />
                        </FormControl>
                        {/* <FormDescription>** If paper category is type of "Assessment" & "Mock"</FormDescription> */}
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="topics"
                    render={({ field }) => (
                      <FormItem className="col-span-2">
                        <FormLabel required>Topics</FormLabel>
                        <FormControl>
                          <ReactSelect
                            value={topicOptions ? topicOptions.filter((option) => field.value && field.value.includes(option.value)) : []}
                            onChange={(e) => field.onChange(e.map((option) => option.value))}
                            options={topicOptions}
                            placeholder=''
                            isMulti
                            isDisabled={isOptionsLoading}
                          />
                        </FormControl>
                        {/* <FormDescription>** Select if paper category is type of "Assessment" & "Mock"</FormDescription> */}
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>}

                <FormField
                  control={form.control}
                  name="paper_image_path"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel>Paper Attachment</FormLabel>
                      <FileUploader
                        value={field.value}
                        onValueChange={field.onChange}
                        reSelect={true}
                        dropzoneOptions={{
                          // accept: { "image/*": [] },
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
                                  height={100}
                                  width={100}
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

                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel>Status</FormLabel>
                      <FormControl>
                        <Select onValueChange={field.onChange} value={field.value} >
                          <FormControl>
                            <SelectTrigger
                              variant='ringShadow'
                              style={{ color: field.value === 'active' ? 'var(--color-green-500)' : 'var(--color-red-500)' }}
                            >
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {STATUS_OPTIONS.map((option) => (
                              <SelectItem
                                key={option.value}
                                value={option.value}
                                style={{ color: option.color }}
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
              </div>

              <div className='flex items-center gap-4 py-4 border-t'>
                <Button type="submit" variant="gradient" isLoading={createPaperMutation.isPending || updatePaperMutation.isPending} loadingText='Submitting...' disabled={isPaperLoading}>
                  Submit
                </Button>
                <Button type="button" variant="outline" color="ghost" className={`cursor-pointer`} onClick={onHide}>Cancel</Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default AcademicPaperForm
