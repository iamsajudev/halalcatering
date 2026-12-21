import Link from "next/link";

export default function ProductNotFound() {
    return (
        <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#243d32] dark:text-[#7cc49b]">
                Product Not Found
            </p>
            <h1 className="mt-3 font-serif text-3xl font-medium text-ink sm:text-4xl">
                This catering dish isn&apos;t available
            </h1>
            <p className="mt-2 text-sm text-ink/75">
                Browse our categories to explore current Halal trays, boxes, and platters.
            </p>
            <Link
                href="/menus"
                className="mt-6 rounded-full bg-[#243d32] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white dark:bg-[#315946]"
            >
                Browse Categories
            </Link>
        </section>
    );
}