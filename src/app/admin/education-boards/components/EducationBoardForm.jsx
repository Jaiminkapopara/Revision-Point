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
import { createEducationBoard, getEducationBoardById, updateEducationBoard } from '@/services/educationBoards.services';

const schema = yup.object().shape({
  board_name: yup.string().required("Board Name is required"),
  board_description: yup.string().notRequired(),
  status: yup.string().notRequired(),
})

const defaultValues = {
  board_name: '',
  board_description: '',
  status: 'active',
}

const EducationBoardForm = ({ isOpen, onHide, isEdit, selectedData }) => {
  
  const queryClient = useQueryClient();

  const form = useForm({
    resolver: yupResolver(schema),
    defaultValues: defaultValues,
  });

  const { data: boards, isLoading: isBoardLoading, error: boardError } = useQuery({
    queryKey: QUERY_KEYS.BOARD_BY_ID(selectedData?.education_board_id),
    queryFn: () => getEducationBoardById({ boardId: selectedData?.education_board_id }),
    enabled: !!selectedData?.education_board_id,
  })

  useEffect(() => {
    if (boardError) {
      toastError(`Error fetching boards`, boardError);
    }
  }, [boardError])

  useEffect(() => {
    if (boards?.data?.result) {
      form.reset(boards?.data?.result);
    }
  }, [boards])

  const handleModalClose = () => {
    form.reset(defaultValues);
    onHide();
  }

  const createBoardMutation = useMutation({
    mutationFn: createEducationBoard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.BOARDS });
      toastSuccess("Education Board created successfully");
      handleModalClose();
    },
    onError: (error) => {
      toastError(`Error creating education board`, error);
    }
  });

  const updateBoardMutation = useMutation({
    mutationFn: updateEducationBoard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.BOARDS });
      toastSuccess("Education Board updated successfully");
      handleModalClose();
    },
    onError: (error) => {
      toastError(`Error updating education board`, error);
    }
  });

  const handleFormSubmit = (data) => {
    if (isEdit) {
      updateBoardMutation.mutate({ boardId: selectedData?.education_board_id, body: data });
    }
    else {
      createBoardMutation.mutate({ body: data });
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
          <DialogTitle>{isEdit ? "Edit Education Board" : "Create Education Board"}</DialogTitle>
        </DialogHeader>
        <div className="py-4 px-8 w-full h-full">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4 mx-auto">
              <div className='grid grid-cols-1 gap-4 items-center'>
                <FormField
                  control={form.control}
                  name="board_name"
                  render={({ field }) => (
                    <FormItem className="col-span-1">
                      <FormLabel required>Education Board Name</FormLabel>
                      <FormControl>
                        <Input variant='ringShadow' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="board_description"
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
                <Button type="submit" variant="gradient" isLoading={createBoardMutation.isPending || updateBoardMutation.isPending} loadingText='Submitting...' disabled={isBoardLoading}>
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

export default EducationBoardForm
