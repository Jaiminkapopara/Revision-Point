import { toast } from "sonner"

const isProduction = process.env.NEXT_PUBLIC_PROD === "true";

export const toastError = (title, errorMessage) => {
    const finalErrorMessage = isProduction ? errorMessage?.err?.error || JSON.stringify(errorMessage) : JSON.stringify(errorMessage);

    return toast.error(`${title}: ${finalErrorMessage ? finalErrorMessage : null}`)
}

export const toastSuccess = (title) => {
    return toast.success(`${title}`)
}

export const ToastInfo = (title) => {
    return toast.info(`${title}`)
}

export const ToastWarning = (title) => {
    return toast.warning(`${title}`)
}
