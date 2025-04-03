"use client"

import { useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/tremor/tremor-dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { TextareaAutosize } from '@/components/ui/textarea-autosize';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { STATUS_OPTIONS } from '@/utils/constants/common-constants';
import { QUERY_KEYS } from '../utils/constants';
import { createSubject, getSubjectById, updateSubject } from '@/services/subjects.services';
import { Button } from '@/components/ui/button';
import { toastError, toastSuccess } from '@/utils/toast.utils';

const defaultValues = {
    subject_name: '',
    subject_description: '',
    status: 'active',
}

const schema = yup.object().shape({
    subject_name: yup.string().required("Subject Name is required"),
    subject_description: yup.string().notRequired(),
    status: yup.string().notRequired(),
})

const SubjectForm = ({ isOpen, onHide, isEdit, selectedData }) => {

    const queryClient = useQueryClient();

    const form = useForm({
        resolver: yupResolver(schema),
        defaultValues: defaultValues,
    });

    const { data: subject, isLoading: isSubjectLoading, error: subjectError } = useQuery({
        queryKey: QUERY_KEYS.SUBJECT_BY_ID(selectedData?.subject_id),
        queryFn: () => getSubjectById({ subjectId: selectedData?.subject_id }),
        enabled: !!selectedData?.subject_id,
    })

    useEffect(() => {
        if (subjectError) {
            toastError(`Error fetching subject`, subjectError);
        }
    }, [subjectError])

    useEffect(() => {
        if(subject?.data?.result){
            form.reset(subject?.data?.result);
        }
    }, [subject])

    const handleModalClose = () => {
        form.reset(defaultValues);
        onHide();
    }

    const createSubjectMutation = useMutation({
        mutationFn: createSubject,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SUBJECTS });
            toastSuccess("Subject created successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error creating subject`, error);
        }
    });

    const updateSubjectMutation = useMutation({
        mutationFn: updateSubject,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SUBJECTS });
            toastSuccess("Subject updated successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error updating subject`, error);
        }
    });

    const handleFormSubmit = (data) => {
        if (isEdit) {
            updateSubjectMutation.mutate({ subjectId: selectedData?.subject_id, body: data });
        }
        else {
            createSubjectMutation.mutate({ body: data });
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
                    <DialogTitle>{isEdit ? "Edit Subject" : "Create Subject"}</DialogTitle>
                </DialogHeader>
                <div className="py-4 px-8 w-full h-full">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4 mx-auto">
                            <div className='grid grid-cols-1 gap-4 items-center'>
                                <FormField
                                    control={form.control}
                                    name="subject_name"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel required>Subject Name</FormLabel>
                                            <FormControl>
                                                <Input variant='ringShadow' {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="subject_description"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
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
                                    name="status"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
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
                                <Button type="submit" variant="gradient" isLoading={createSubjectMutation.isPending || updateSubjectMutation.isPending} loadingText='Submitting...' disabled={isSubjectLoading}>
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

export default SubjectForm
