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
import { userSignIn } from "@/services/auth.services";
import { useMutation } from "@tanstack/react-query";
import { toastError, toastSuccess } from "@/utils/toast.utils";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import { useUser } from "@/contexts/UserProvider";
import { buildAuthUrl, getSafeRedirectPath } from "@/utils/redirect.utils";

const formSchema = z.object({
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
        })
});

const defaultValues = {
    email: "",
    password: "",
};

const SignInForm = () => {

    const router = useRouter()
    const searchParams = useSearchParams()
    const { setUser } = useUser()

    // Where to land after signing in. Someone who arrived from a shared link
    // should end up back on what they clicked, not on the home page.
    // getSafeRedirectPath rejects anything that isn't a same-origin path, so
    // this parameter can't be used to bounce users off to another site.
    const redirectTo = getSafeRedirectPath(searchParams.get("redirect"))

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: defaultValues,
    });

    const signInMutation = useMutation({
        mutationFn: userSignIn,
        onSuccess: (data) => {
            const { token, ...userData } = data.data.result || {};
            toastSuccess("SignIn successful.");
            form.reset(defaultValues);
            setUser(userData)
            localStorage.setItem("user", JSON.stringify(userData));
            // Store the token so the api interceptor can send it as a Bearer
            // header (the auth cookie is blocked cross-site in production).
            if (token) localStorage.setItem("token", token);
            router.replace(redirectTo)
        },
        onError: (error) => {
            toastError(`Error in SignIn`, error);
        }
    });

    const onSubmit = (data) => {
        signInMutation.mutate({ body: data })
    };

    return (
        <Card className="bg-blue-tertiary border-none shadow-none py-8">
            <CardHeader className="w-full flex flex-col items-center justify-center">
                <CardTitle className="text-2xl font-bold dark:text-white text-blue-secondary">
                    Sign In
                </CardTitle>
                <CardDescription>
                    Welcome back! Please log in to access your account.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className=" space-y-4 mx-auto"
                    >
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter your email" {...field} className="bg-muted" type="email" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter your password" className="bg-muted" {...field} type="password" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="flex flex-col items-center gap-4 py-2">
                            <Button variant="primary" className="w-full rounded-md" type="submit" disabled={signInMutation.isPending} isLoading={signInMutation.isPending} >
                                Submit
                            </Button>
                            <div className="flex items-center justify-center gap-2"><p className="text-sm ">Don't have an account?</p> <Link href={buildAuthUrl("/sign-up", redirectTo)} className="underline text-sm text-blue-500 hover:text-blue-600">Sign Up</Link></div>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
};

export default SignInForm;
