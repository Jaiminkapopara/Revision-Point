"use client"

import { useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/tremor/tremor-dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '../utils/constants';
import { Button } from '@/components/ui/button';
import { toastError, toastSuccess } from '@/utils/toast.utils';
import { createSchoolExam, getSchoolExamById, updateSchoolExam } from '@/services/schools.services';
import { TextareaAutosize } from '@/components/ui/textarea-autosize';
import { useParams } from 'next/navigation';

const defaultValues = {
    exam_name: '',
    exam_board: '',
    exam_date: '',
    syllabus: '',
}

const schema = yup.object().shape({
    exam_name: yup.string().required("Exam Name is required"),
    exam_board: yup.string().required("Exam Board is required"),
    exam_date: yup.string().notRequired(),
    syllabus: yup.string().notRequired(),
})

const ExamForm = ({ isOpen, onHide, isEdit, selectedData, boardOptions }) => {

    const queryClient = useQueryClient();
    const { schoolId } = useParams();

    const form = useForm({
        resolver: yupResolver(schema),
        defaultValues: defaultValues,
    });

    const { data: exam, isLoading: examLoading, error: examError } = useQuery({
        queryKey: QUERY_KEYS.SCHOOL_EXAM_BY_ID(selectedData?.school_exam_id),
        queryFn: () => getSchoolExamById({ schoolExamId: selectedData?.school_exam_id }),
        enabled: !!selectedData?.school_exam_id,
    })

    useEffect(() => {
        if (examError) {
            toastError(`Error fetching exam`, examError);
        }
    }, [examError])

    useEffect(() => {
        if (exam?.data?.result) {
            form.reset(exam?.data?.result);
        }
    }, [exam])

    const handleModalClose = () => {
        form.reset(defaultValues);
        onHide();
    }

    const createSchoolExamMutation = useMutation({
        mutationFn: createSchoolExam,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SCHOOL_EXAMS_BY_SCHOOL_ID(selectedData?.school_id) });
            toastSuccess("Exam created successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error creating exam`, error);
        }
    });

    const updateSchoolExamMutation = useMutation({
        mutationFn: updateSchoolExam,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SCHOOL_EXAMS_BY_SCHOOL_ID(selectedData?.school_id) });
            toastSuccess("Exam updated successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error updating exam`, error);
        }
    });

    const handleFormSubmit = (data) => {
        if (isEdit) {
            updateSchoolExamMutation.mutate({ schoolExamId: selectedData?.school_exam_id, body: { ...data, school_id: schoolId } });
        }
        else {
            createSchoolExamMutation.mutate({ body: { ...data, school_id: schoolId } });
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={handleModalClose} >
            <DialogContent
                size="3xl"
                stopOutsideClick={true}
                aria-describedby={undefined}
            >
                <DialogHeader className='flex-row justify-between p-4 border-b'>
                    <DialogTitle>{isEdit ? "Edit Exam" : "Create Exam"}</DialogTitle>
                </DialogHeader>
                <div className="py-4 px-8 w-full h-full">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4 mx-auto">
                            <div className='grid grid-cols-1 gap-4 items-center'>
                                <FormField
                                    control={form.control}
                                    name="exam_name"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel required>Exam Name</FormLabel>
                                            <FormControl>
                                                <Input variant='ringShadow' {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="exam_board"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel required>Exam Board</FormLabel>
                                            <FormControl>
                                                <Select onValueChange={field.onChange} value={field.value} >
                                                    <FormControl>
                                                        <SelectTrigger variant='ringShadow'>
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {boardOptions.map((option) => (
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
                                    name="exam_date"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel>Exam Date</FormLabel>
                                            <FormControl>
                                                <Input variant='ringShadow' type="date" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="syllabus"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel>Syllabus</FormLabel>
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
                            </div>

                            <div className='flex items-center gap-4 py-4 border-t'>
                                <Button type="submit" variant="gradient" isLoading={createSchoolExamMutation.isPending || updateSchoolExamMutation.isPending} loadingText='Submitting...' disabled={examLoading}>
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

export default ExamForm
