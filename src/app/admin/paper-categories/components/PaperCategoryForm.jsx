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
import { AGE_GROUP_OPTIONS, PAPER_TYPE_OPTIONS, STATUS_OPTIONS } from '@/utils/constants/common-constants';
import { QUERY_KEYS } from '../utils/constants';
import { Button } from '@/components/ui/button';
import { toastError, toastSuccess } from '@/utils/toast.utils';
import { createPaperCategory, getPaperCategoryById, updatePaperCategory } from '@/services/paperCategories.services';

const defaultValues = {
    paper_category_title: '',
    paper_category_description: '',
    paper_type: 'past_paper',
    age_group: '',
    status: 'active',
}

const schema = yup.object().shape({
    paper_category_title: yup.string().required("Paper Category is required"),
    paper_category_description: yup.string().notRequired(),
    paper_type: yup.string().required("Paper Type is required"),
    age_group: yup.string().required("Age Group is required"),
    status: yup.string().notRequired(),
})

const PaperCategoryForm = ({ isOpen, onHide, isEdit, selectedData }) => {

    const queryClient = useQueryClient();

    const form = useForm({
        resolver: yupResolver(schema),
        defaultValues: defaultValues,
    });

    const { data: paperCategory, isLoading: paperCategoryLoading, error: paperCategoryError } = useQuery({
        queryKey: QUERY_KEYS.PAPER_CATEGORY_BY_ID(selectedData?.paper_category_id),
        queryFn: () => getPaperCategoryById({ paperCategoryId: selectedData?.paper_category_id }),
        enabled: !!selectedData?.paper_category_id,
    })

    useEffect(() => {
        if (paperCategoryError) {
            toastError(`Error fetching paper category`, paperCategoryError);
        }
    }, [paperCategoryError])

    useEffect(() => {
        if (paperCategory?.data?.result) {
            form.reset(paperCategory?.data?.result);
        }
    }, [paperCategory])

    const handleModalClose = () => {
        form.reset(defaultValues);
        onHide();
    }

    const createPaperCategoryMutation = useMutation({
        mutationFn: createPaperCategory,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PAPER_CATEGORIES });
            toastSuccess("Category created successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error creating paper category`, error);
        }
    });

    const updatePaperCategoryMutation = useMutation({
        mutationFn: updatePaperCategory,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PAPER_CATEGORIES });
            toastSuccess("Category updated successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error updating paper category`, error);
        }
    });

    const handleFormSubmit = (data) => {
        if (isEdit) {
            updatePaperCategoryMutation.mutate({ paperCategoryId: selectedData?.paper_category_id, body: data });
        }
        else {
            createPaperCategoryMutation.mutate({ body: data });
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
                    <DialogTitle>{isEdit ? "Edit Paper Category" : "Create Paper Category"}</DialogTitle>
                </DialogHeader>
                <div className="py-4 px-8 w-full h-full">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4 mx-auto">
                            <div className='grid grid-cols-1 gap-4 items-center'>
                                <FormField
                                    control={form.control}
                                    name="paper_category_title"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel required>Paper Category Title</FormLabel>
                                            <FormControl>
                                                <Input variant='ringShadow' {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="paper_category_description"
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
                                    name="paper_type"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel required>Paper Type</FormLabel>
                                            <FormControl>
                                                <Select onValueChange={field.onChange} value={field.value} >
                                                    <FormControl>
                                                        <SelectTrigger variant='ringShadow'>
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {PAPER_TYPE_OPTIONS.map((option) => (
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
                                    name="age_group"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel required>Age Group</FormLabel>
                                            <FormControl>
                                                <Select onValueChange={field.onChange} value={field.value} >
                                                    <FormControl>
                                                        <SelectTrigger variant='ringShadow'>
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {AGE_GROUP_OPTIONS.map((option) => (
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
                                <Button type="submit" variant="gradient" isLoading={createPaperCategoryMutation.isPending || updatePaperCategoryMutation.isPending} loadingText='Submitting...' disabled={paperCategoryLoading}>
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

export default PaperCategoryForm
