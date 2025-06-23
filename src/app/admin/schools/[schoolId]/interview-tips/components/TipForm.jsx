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
import { createSchoolExam, createSchoolInterviewTip, getSchoolExamById, getSchoolInterviewTipById, updateSchoolExam, updateSchoolInterviewTip } from '@/services/schools.services';
import { TextareaAutosize } from '@/components/ui/textarea-autosize';
import { useParams } from 'next/navigation';

const defaultValues = {
    tip_title: '',
    tip_content: '',
}

const schema = yup.object().shape({
    tip_title: yup.string().required("Tip Title is required"),
    tip_content: yup.string().required("Tip Content is required"),
})

const TipForm = ({ isOpen, onHide, isEdit, selectedData }) => {

    const queryClient = useQueryClient();
    const { schoolId } = useParams();

    const form = useForm({
        resolver: yupResolver(schema),
        defaultValues: defaultValues,
    });

    const { data: tip, isLoading: tipLoading, error: tipError } = useQuery({
        queryKey: QUERY_KEYS.SCHOOL_INTERVIEW_TIP_BY_ID(selectedData?.school_interview_tip_id),
        queryFn: () => getSchoolInterviewTipById({ schoolInterviewTipId: selectedData?.school_interview_tip_id }),
        enabled: !!selectedData?.school_interview_tip_id,
    })

    useEffect(() => {
        if (tipError) {
            toastError(`Error fetching tip`, tipError);
        }
    }, [tipError])

    useEffect(() => {
        if (tip?.data?.result) {
            form.reset(tip?.data?.result);
        }
    }, [tip])

    const handleModalClose = () => {
        form.reset(defaultValues);
        onHide();
    }

    const createSchoolTipMutation = useMutation({
        mutationFn: createSchoolInterviewTip,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SCHOOL_INTERVIEW_TIPS_BY_SCHOOL_ID(schoolId) });
            toastSuccess("Tip created successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error creating tip`, error);
        }
    });

    const updateSchoolTipMutation = useMutation({
        mutationFn: updateSchoolInterviewTip,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SCHOOL_INTERVIEW_TIPS_BY_SCHOOL_ID(schoolId) });
            toastSuccess("Tip updated successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error updating tip`, error);
        }
    });

    const handleFormSubmit = (data) => {
        if (isEdit) {
            updateSchoolTipMutation.mutate({ schoolInterviewTipId: selectedData?.school_interview_tip_id, body: { ...data, school_id: schoolId } });
        }
        else {
            createSchoolTipMutation.mutate({ body: { ...data, school_id: schoolId } });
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
                    <DialogTitle>{isEdit ? "Edit Tip" : "Create Tip"}</DialogTitle>
                </DialogHeader>
                <div className="py-4 px-8 w-full h-full">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4 mx-auto">
                            <div className='grid grid-cols-1 gap-4 items-center'>
                                <FormField
                                    control={form.control}
                                    name="tip_title"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel required>Tip Title</FormLabel>
                                            <FormControl>
                                                <Input variant='ringShadow' {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="tip_content"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel required>Tip Content</FormLabel>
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
                                <Button type="submit" variant="gradient" isLoading={createSchoolTipMutation.isPending || updateSchoolTipMutation.isPending} loadingText='Submitting...' disabled={tipLoading}>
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

export default TipForm
