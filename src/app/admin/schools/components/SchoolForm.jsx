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
import { createSchool, getSchoolById, updateSchool } from '@/services/schools.services';
import { FileInput, FileUploader, FileUploaderContent, FileUploaderItem } from '@/components/ui/file-upload';
import { UploadCloud } from 'lucide-react';
import Image from 'next/image';

const defaultValues = {
    school_name: '',
    school_description: '',
    logo_path: '',
    website_url: '',
    contact_number: '',
    contact_email: '',
    location: '',
    year_of_establishment: '',
    status: 'active',
}

const schema = yup.object().shape({
    school_name: yup.string().required("School is required"),
    school_description: yup.string().notRequired(),
    logo_path: yup.mixed().notRequired(),
    website_url: yup.string().notRequired(),
    contact_number: yup.string().notRequired(),
    contact_email: yup.string().notRequired(),
    location: yup.string().notRequired(),
    year_of_establishment: yup.string().notRequired(),
    status: yup.string().notRequired(),
})

const SchoolForm = ({ isOpen, onHide, isEdit, selectedData }) => {

    const queryClient = useQueryClient();

    const form = useForm({
        resolver: yupResolver(schema),
        defaultValues: defaultValues,
    });

    const { data: school, isLoading: schoolLoading, error: schoolError } = useQuery({
        queryKey: QUERY_KEYS.SCHOOL_BY_ID(selectedData?.school_id),
        queryFn: () => getSchoolById({ schoolId: selectedData?.school_id }),
        enabled: !!selectedData?.school_id,
    })

    useEffect(() => {
        if (schoolError) {
            toastError(`Error fetching school`, schoolError);
        }
    }, [schoolError])

    useEffect(() => {
        if (school?.data?.result) {
            form.reset(school?.data?.result);
            form.setValue("logo_path", null);
        }
    }, [school])

    const handleModalClose = () => {
        form.reset(defaultValues);
        onHide();
    }

    const createSchoolMutation = useMutation({
        mutationFn: createSchool,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SCHOOLS });
            toastSuccess("School created successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error creating school`, error);
        }
    });

    const updateSchoolMutation = useMutation({
        mutationFn: updateSchool,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SCHOOLS });
            toastSuccess("School updated successfully");
            handleModalClose();
        },
        onError: (error) => {
            toastError(`Error updating school`, error);
        }
    });

    const handleFormSubmit = (data) => {
        console.log("data", data)
        if (isEdit) {
            updateSchoolMutation.mutate({ schoolId: selectedData?.school_id, body: data });
        }
        else {
            createSchoolMutation.mutate({ body: data });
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
                    <DialogTitle>{isEdit ? "Edit School" : "Create School"}</DialogTitle>
                </DialogHeader>
                <div className="py-4 px-8 w-full h-full">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4 mx-auto">
                            <div className='grid grid-cols-2 gap-4 items-center'>
                                <FormField
                                    control={form.control}
                                    name="school_name"
                                    render={({ field }) => (
                                        <FormItem className="col-span-2">
                                            <FormLabel required>School Name</FormLabel>
                                            <FormControl>
                                                <Input variant='ringShadow' {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="school_description"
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
                                    name="logo_path"
                                    render={({ field }) => (
                                        <FormItem className="col-span-2">
                                            <FormLabel>Logo</FormLabel>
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
                                                {(field.value && field.value.length > 0) && (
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
                                    name="contact_number"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel>Contact Number</FormLabel>
                                            <FormControl>
                                                <Input variant='ringShadow' {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="contact_email"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel>Contact Email</FormLabel>
                                            <FormControl>
                                                <Input variant='ringShadow' {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="website_url"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel>Website URL</FormLabel>
                                            <FormControl>
                                                <Input variant='ringShadow' {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="location"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel>Location</FormLabel>
                                            <FormControl>
                                                <Input variant='ringShadow' {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="year_of_establishment"
                                    render={({ field }) => (
                                        <FormItem className="col-span-1">
                                            <FormLabel>Year of Establishment</FormLabel>
                                            <FormControl>
                                                <Input variant='ringShadow' {...field} type="number" />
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
                                <Button type="submit" variant="gradient" isLoading={createSchoolMutation.isPending || updateSchoolMutation.isPending} loadingText='Submitting...' disabled={schoolLoading}>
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

export default SchoolForm
