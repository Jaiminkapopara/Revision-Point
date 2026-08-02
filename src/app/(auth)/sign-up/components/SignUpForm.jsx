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
import { AGE_GROUP_OPTIONS } from "@/utils/constants/common-constants";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter, useSearchParams } from "next/navigation";
import { buildAuthUrl, getSafeRedirectPath } from "@/utils/redirect.utils";

const formSchema = z.object({
    first_name: z.string().min(1, "First name is required"),
    last_name: z.string().min(1, "Last name is required"),
    user_name: z.string().min(1, "Username is required"),
    whatsapp_number: z.string(),
    email: z.string().email("Invalid email"),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters long")
        .max(64, "Password must not exceed 64 characters")
        .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
        .regex(/[a-z]/, "Password must contain at least one lowercase letter")
        .regex(/[0-9]/, "Password must contain at least one number")
        .regex(/[@$!%*?&]/, "Password must contain at least one special character (@$!%*?&)")
        .refine((password) => !password.includes(" "), {
            message: "Password must not contain spaces"
        }),
    age_group: z.enum(["pre_11_+", "11_+", "13_+", "1_to_6"]).default("pre_11_+"),
});

const defaultValues = {
    first_name: "",
    last_name: "",
    user_name: "",
    whatsapp_number: "",
    email: "",
    password: "",
    user_type: "student",
    age_group: "pre_11_+"
};

const SignUpForm = () => {

    const router = useRouter();
    const searchParams = useSearchParams();

    // Carried through from a shared link so the new account lands back on the
    // paper or question that brought them here. Validated as a same-origin path.
    const redirectTo = getSafeRedirectPath(searchParams.get("redirect"));

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: defaultValues,
    });

    const signUpMutation = useMutation({
        mutationFn: userSignUp,
        onSuccess: () => {
            toastSuccess("SignUp successful.");
            form.reset(defaultValues);
            // Sign-up does not issue a session, so send them to sign in — still
            // holding onto where they were originally headed.
            router.push(buildAuthUrl("/sign-in", redirectTo));
        },
        onError: (error) => {
            toastError(`Error in SignUp`, error);
        }
    });

    const onSubmit = (data) => {
        signUpMutation.mutate({ body: { ...data, user_type: "student" } })
    };

    return (
        <Card className="bg-blue-tertiary border-none shadow-none py-2">
            <CardHeader className="w-full flex flex-col items-center justify-center">
                <CardTitle className="text-2xl font-bold dark:text-white text-blue-secondary">
                    Sign Up
                </CardTitle>
                <CardDescription>
                    Create an account to unlock exclusive features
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
                                name="user_name"
                                render={({ field }) => (
                                    <FormItem className="col-span-1">
                                        <FormLabel>User Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter your user name" className="bg-muted" {...field} />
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
                                        <FormLabel>Age Group</FormLabel>
                                        <FormControl>
                                            <Select
                                                value={field.value}
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                            >
                                                <SelectTrigger className="bg-muted">
                                                    <SelectValue placeholder="Select age group"/>
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {AGE_GROUP_OPTIONS.map((option) => (
                                                        <SelectItem key={option.value} value={option.value}>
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
                                name="password"
                                render={({ field }) => (
                                    <FormItem className="col-span-2">
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter your password" className="bg-muted" {...field} type="password" />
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
                            <div className="flex items-center justify-center gap-2"><p className="text-sm ">Already have an account?</p> <Link href={buildAuthUrl("/sign-in", redirectTo)} className="underline text-sm text-blue-500 hover:text-blue-600">Sign In</Link></div>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
};

export default SignUpForm;
