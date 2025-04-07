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
import { Button } from '@/components/ui/button';
import { toastError, toastSuccess } from '@/utils/toast.utils';
import { createPaperGroup, getPaperGroupById, updatePaperGroup } from '@/services/paperGroups.services';
import ReactSelect from '@/components/ui/react-select/react-select';
import { getActivePaperCategories } from '@/services/paperCategories.services';

const defaultValues = {
    paper_group_title: '',
    paper_group_description: '',
    paper_category_id: '',
    status: 'active',
}

const schema = yup.object().shape({
    paper_group_title: yup.string().required("Paper Group is required"),
    paper_group_description: yup.string().notRequired(),
    paper_category_id: yup.string().required("Paper Category is required"),
    status: yup.string().notRequired(),
})

const PaperGroupForm = ({ isOpen, onHide, isEdit, paperCategoriesLoading, selectedData, paperCategoriesOptions }) => {

    const queryClient = useQueryClient();

    const form = useForm({
        resolver: yupResolver(schema),
        defaultValues: defaultValues,
    });

    const { data: paperGroup, isLoading: paperGroupLoading, error: paperGroupError } = useQuery({
        queryKey: QUERY_KEYS.PAPER_GROUP_BY_ID(selectedData?.paper_group_id),
        queryFn: () => getPaperGroupById({ paperGroupId: selectedData?.paper_group_id }),
        enabled: !!selectedData?.paper_group_id,
    })

    useEffect(() => {
        if (paperGroupError) {
            toastError(`Error fetching paper group`, paperGroupError);
        }
    }, [paperGroupError])

    useEffect(() => {
        if (paperGroup?.data?.result) {
            form.reset(paperGroup?.data?.result);
        }
    }, [paperGroup])

    const handleModalClose = () => {
        form.reset(defaultValues);
        onHide();
    }

    const createPaperGroupMutation = useMutation({
        mutationFn: createPaperGroup,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PAPER_GROUPS });
            toastSuccess("Group created successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error creating paper group`, error);
        }
    });

    const updatePaperGroupMutation = useMutation({
        mutationFn: updatePaperGroup,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PAPER_GROUPS });
            toastSuccess("Group updated successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error updating paper group`, error);
        }
    });

    const handleFormSubmit = (data) => {
        if (isEdit) {
            updatePaperGroupMutation.mutate({ paperGroupId: selectedData?.paper_group_id, body: data });
        }
        else {
            createPaperGroupMutation.mutate({ body: data });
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
                    <DialogTitle>{isEdit ? "Edit Paper Group" : "Create Paper Group"}</DialogTitle>
                </DialogHeader>
                <div className="py-4 px-8 w-full h-full">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4 mx-auto">
                            <div className='grid grid-cols-1 gap-4 items-center'>
                                <FormField
                                    control={form.control}
                                    name="paper_group_title"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel required>Paper Group Title</FormLabel>
                                            <FormControl>
                                                <Input variant='ringShadow' {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="paper_group_description"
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
                                    name="paper_category_id"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel required>Paper Category</FormLabel>
                                            <FormControl>
                                                <ReactSelect
                                                    options={paperCategoriesOptions}
                                                    placeholder=""
                                                    value={paperCategoriesOptions ? paperCategoriesOptions.find((option) => option.value === field.value) : null}
                                                    onChange={(e) => field.onChange(e.value)}
                                                    isLoading={paperCategoriesLoading}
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
                                <Button type="submit" variant="gradient" isLoading={createPaperGroupMutation.isPending || updatePaperGroupMutation.isPending} loadingText='Submitting...' disabled={paperGroupLoading}>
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

export default PaperGroupForm
