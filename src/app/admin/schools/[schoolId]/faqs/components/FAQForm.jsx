"use client"

import { useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from "react-hook-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/tremor/tremor-dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '../utils/constants';
import { Button } from '@/components/ui/button';
import { toastError, toastSuccess } from '@/utils/toast.utils';
import { createSchoolFaq, getSchoolFaqById, updateSchoolFaq } from '@/services/schools.services';
import { TextareaAutosize } from '@/components/ui/textarea-autosize';
import { useParams } from 'next/navigation';

const defaultValues = {
    question: '',
    answer: '',
}

const schema = yup.object().shape({
    question: yup.string().required("Question is required"),
    answer: yup.string().required("Answer is required"),
})

const FAQForm = ({ isOpen, onHide, isEdit, selectedData }) => {

    const queryClient = useQueryClient();
    const { schoolId } = useParams();

    const form = useForm({
        resolver: yupResolver(schema),
        defaultValues: defaultValues,
    });

    const { data: faq, isLoading: faqLoading, error: faqError } = useQuery({
        queryKey: QUERY_KEYS.SCHOOL_FAQ_BY_ID(selectedData?.school_faq_id),
        queryFn: () => getSchoolFaqById({ schoolFaqId: selectedData?.school_faq_id }),
        enabled: !!selectedData?.school_faq_id,
    })

    useEffect(() => {
        if (faqError) {
            toastError(`Error fetching faq`, faqError);
        }
    }, [faqError])

    useEffect(() => {
        if (faq?.data?.result) {
            form.reset(faq?.data?.result);
        }
    }, [faq])

    const handleModalClose = () => {
        form.reset(defaultValues);
        onHide();
    }

    const createSchoolFAQMutation = useMutation({
        mutationFn: createSchoolFaq,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SCHOOL_FAQS_BY_SCHOOL_ID(schoolId) });
            toastSuccess("FAQ created successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error creating faq`, error);
        }
    });

    const updateSchoolFAQMutation = useMutation({
        mutationFn: updateSchoolFaq,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SCHOOL_FAQS_BY_SCHOOL_ID(schoolId) });
            toastSuccess("FAQ updated successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error updating faq`, error);
        }
    });

    const handleFormSubmit = (data) => {
        if (isEdit) {
            updateSchoolFAQMutation.mutate({ schoolFaqId: selectedData?.school_faq_id, body: { ...data, school_id: schoolId } });
        }
        else {
            createSchoolFAQMutation.mutate({ body: { ...data, school_id: schoolId } });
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
                    <DialogTitle>{isEdit ? "Edit FAQ" : "Create FAQ"}</DialogTitle>
                </DialogHeader>
                <div className="py-4 px-8 w-full h-full">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4 mx-auto">
                            <div className='grid grid-cols-1 gap-4 items-center'>
                                <FormField
                                    control={form.control}
                                    name="question"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel required>Question</FormLabel>
                                            <FormControl>
                                                <Input variant='ringShadow' {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="answer"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel>Answer</FormLabel>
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
                                <Button type="submit" variant="gradient" isLoading={createSchoolFAQMutation.isPending || updateSchoolFAQMutation.isPending} loadingText='Submitting...' disabled={faqLoading}>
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

export default FAQForm
