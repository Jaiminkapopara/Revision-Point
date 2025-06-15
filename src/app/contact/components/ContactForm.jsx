"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import React from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { userSignUp } from "@/services/auth.services";
import { useMutation } from "@tanstack/react-query";
import { toastError, toastSuccess } from "@/utils/toast.utils";
import { TextareaAutosize } from "@/components/ui/textarea-autosize";

const formSchema = z.object({
    first_name: z.string().min(1, "First name is required"),
    last_name: z.string().min(1, "Last name is required"),
    whatsapp_number: z.string(),
    email: z.string().email("Invalid email"),
    message: z.string().min(1, "Message is required"),
});

const defaultValues = {
    first_name: "",
    last_name: "",
    whatsapp_number: "",
    email: "",
    message: "",
};

const ContactForm = () => {

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: defaultValues,
    });

    const signUpMutation = useMutation({
        mutationFn: userSignUp,
        onSuccess: () => {
            toastSuccess("Message sent successfully.");
            form.reset(defaultValues);
        },
        onError: (error) => {
            toastError(`Error in sending message`, error);
        }
    });

    const onSubmit = (data) => {
        signUpMutation.mutate({ body: { ...data } })
    };

    return (
        <Card className="bg-blue-tertiary border-none shadow-none py-2">
            <CardHeader className="w-full flex flex-col items-center justify-center">
                <CardTitle className="text-2xl font-bold dark:text-white text-blue-secondary">
                    Contact Us
                </CardTitle>
                <CardDescription>
                    Send us a message to get in touch
                </CardDescription>
            </CardHeader>
            <CardContent className="">
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className=" space-y-4 mx-auto"
                    >
                        <div className=" grid grid-cols-2 gap-2 space-y-4 mx-auto">
                            <FormField
                                control={form.control}
                                name="first_name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>First Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter your first name" className="bg-muted" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="last_name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Last Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter your last name" className="bg-muted" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="whatsapp_number"
                                render={({ field }) => (
                                    <FormItem className="col-span-2">
                                        <FormLabel>Whatsapp Number</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter your Whatsapp number" className="bg-muted" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem className="col-span-2">
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter your email" className="bg-muted" {...field} type="email" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="message"
                                render={({ field }) => (
                                    <FormItem className="col-span-2">
                                        <FormLabel>Message</FormLabel>
                                        <FormControl>
                                            <TextareaAutosize
                                                variant='ringShadow'
                                                minRows={2}
                                                maxRows={20}
                                                className='resize-y bg-muted'
                                                onValueChange={field.onChange}
                                                placeholder="Enter your message"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="flex flex-col items-center gap-4 py-2">
                            <Button variant="primary" className="w-full rounded-md" type="submit" disabled={signUpMutation.isPending} isLoading={signUpMutation.isPending} >
                                Submit
                            </Button>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
};

export default ContactForm;
