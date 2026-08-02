import CatLoader from "@/components/loaders/CatLoader";

export default function Loading() {
    return (
        <main className="flex min-h-[60vh] w-full items-center justify-center p-6">
            <CatLoader />
        </main>
    );
}
