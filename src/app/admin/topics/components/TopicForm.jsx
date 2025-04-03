"use client"

import { useEffect, useMemo } from 'react';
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
import { createQuestionTopic, getQuestionTopicById, updateQuestionTopic } from '@/services/questionTopics.services';

const schema = yup.object().shape({
    topic_name: yup.string().required("Topic Name is required"),
    topic_description: yup.string().required("Description is required"),
    status: yup.string().notRequired(),
    parent_topic_id: yup.string().notRequired(),
})

const defaultValues = {
    topic_name: '',
    topic_description: '',
    status: 'active',
    parent_topic_id: null,
}

// todo: filter option for not selecting current topic as parent 
const TopicForm = ({ isOpen, onHide, isEdit, selectedData, topicOptions, isTopicOptionLoading }) => {

    const queryClient = useQueryClient();

    const form = useForm({
        resolver: yupResolver(schema),
        defaultValues: defaultValues,
    });

    useEffect(() => {
        if(selectedData?.parent_topic_id){
            form.setValue('parent_topic_id', selectedData?.parent_topic_id);
        }
    }, [selectedData])

    const { data: topics, isLoading: isTopicLoading, error: topicError } = useQuery({
        queryKey: QUERY_KEYS.TOPIC_BY_ID(selectedData?.topic_id),
        queryFn: () => getQuestionTopicById({ topicId: selectedData?.topic_id }),
        enabled: !!selectedData?.topic_id,
    })

    useEffect(() => {
        if (topicError) {
            toastError(`Error fetching topics`, topicError);
        }
    }, [topicError])

    useEffect(() => {
        if (topics?.data?.result) {
            form.reset(topics?.data?.result);
        }
    }, [topics])

    const finalOption = useMemo(() => {
        if (topics?.data?.result?.topic_id) {
            return topicOptions.filter((option) => option.value !== topics?.data?.result?.topic_id);
        }
        else {
            return topicOptions;
        }
    }, [topicOptions, topics])

    const handleModalClose = () => {
        form.reset(defaultValues);
        onHide();
    }

    const createTopicMutation = useMutation({
        mutationFn: createQuestionTopic,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TOPICS });
            toastSuccess("Question Topic created successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error creating question topic`, error);
        }
    });

    const updateTopicMutation = useMutation({
        mutationFn: updateQuestionTopic,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TOPICS });
            toastSuccess("Question Topic updated successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error updating question topic`, error);
        }
    });

    const handleFormSubmit = (data) => {
        if (isEdit) {
            updateTopicMutation.mutate({ topicId: selectedData?.topic_id, body: data });
        }
        else {
            createTopicMutation.mutate({ body: data });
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
                    <DialogTitle>{isEdit ? "Edit Question Topic" : "Create Question Topic"}</DialogTitle>
                </DialogHeader>
                <div className="py-4 px-8 w-full h-full">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4 mx-auto">
                            <div className='grid grid-cols-1 gap-4 items-center'>
                                <FormField
                                    control={form.control}
                                    name="topic_name"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel required>Question Topic Name</FormLabel>
                                            <FormControl>
                                                <Input variant='ringShadow' {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="topic_description"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel required>Description</FormLabel>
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
                                    name="parent_topic_id"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel>Parent Topic</FormLabel>
                                            <FormControl>
                                                <Select onValueChange={(value) => value ? field.onChange(value) : field.onChange(null)} value={field.value} disabled={isTopicOptionLoading || true}>
                                                    <FormControl>
                                                        <SelectTrigger variant='ringShadow'>
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {finalOption.map((option) => (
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
                                <Button type="submit" variant="gradient" isLoading={createTopicMutation.isPending || updateTopicMutation.isPending} loadingText='Submitting...' disabled={isTopicLoading || isTopicOptionLoading}>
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

export default TopicForm
