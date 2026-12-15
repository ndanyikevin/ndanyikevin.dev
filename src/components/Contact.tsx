import { createSignal, Show } from "solid-js";
import { animate, inView } from "motion";
import { assets } from "~/assets/assets";

export default function Contact() {
    const [resultMessage, setResultMessage] = createSignal("");
    const [isSuccess, setIsSuccess] = createSignal(false);
    const [isSubmitting, setIsSubmitting] = createSignal(false);

    async function handleSubmit(e: SubmitEvent) {
        e.preventDefault();
        if (isSubmitting()) return;

        const form = e.currentTarget as HTMLFormElement;
        const formData = new FormData(form);

        setIsSubmitting(true);
        setResultMessage("Sending...");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: "dda46bb0-16d4-4353-a4ad-3387893ccd83",
                    name: formData.get("name"),
                    email: formData.get("email"),
                    message: formData.get("message"),
                }),
            });

            const result = await response.json();
            if (result.success) {
                setIsSuccess(true);
                setResultMessage("Message sent successfully!");
                form.reset();
            } else {
                setIsSuccess(false);
                setResultMessage("Something went wrong. Please try again.");
            }
        } catch {
            setIsSuccess(false);
            setResultMessage("Network error. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <section
            id="contact"
            ref={(el) => {
                inView(
                    el,
                    () => {
                        animate(
                            el,
                            { opacity: [0, 1] },
                            { duration: 1, ease: "easeOut" }
                        );
                    },
                    { amount: "some" }
                );
            }}
            class="w-full scroll-mt-20 bg-[url('/footer-bg-color.png')] bg-size-[90%_auto] bg-center bg-no-repeat px-[12%] py-10 opacity-0 dark:bg-none"
        >
            <h4
                ref={(el) => {
                    inView(
                        el,
                        () => {
                            animate(
                                el,
                                { y: [-20, 0], opacity: [0, 1] },
                                { duration: 0.3, delay: 0.5, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="mb-2 text-center font-ovo text-lg opacity-0"
            >
                Contact me
            </h4>

            <h2
                ref={(el) => {
                    inView(
                        el,
                        () => {
                            animate(
                                el,
                                { y: [-20, 0], opacity: [0, 1] },
                                { duration: 0.5, delay: 0.5, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="text-center font-ovo text-5xl opacity-0"
            >
                Get in touch
            </h2>

            <p
                ref={(el) => {
                    inView(
                        el,
                        () => {
                            animate(
                                el,
                                { opacity: [0, 1] },
                                { duration: 0.7, delay: 0.5, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="mx-auto mt-5 mb-12 max-w-2xl text-center font-ovo text-lg opacity-0"
            >
                Have a project in mind or just want to say hello? Let’s connect and make
                something amazing together.
            </p>

            <form
                ref={(el) => {
                    inView(
                        el,
                        () => {
                            animate(
                                el,
                                { opacity: [0, 1] },
                                { duration: 0.9, delay: 0.5, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="mx-auto max-w-2xl opacity-0"
                onSubmit={handleSubmit}
            >
                <div class="mt-10 mb-8 grid grid-cols-auto gap-6">
                    <input
                        ref={(el) => {
                            inView(
                                el,
                                () => {
                                    animate(
                                        el,
                                        { x: [-50, 0], opacity: [0, 1] },
                                        { duration: 0.6, delay: 1.1, ease: "easeOut" }
                                    );
                                },
                                { amount: "some" }
                            );
                        }}
                        type="text"
                        placeholder="Enter your name"
                        required
                        name="name"
                        class="flex-1 rounded-md border-[0.5px] border-gray-400 bg-white p-3 opacity-0 outline-none dark:border-white/90 dark:bg-darkHover/30"
                    />

                    <input
                        ref={(el) => {
                            inView(
                                el,
                                () => {
                                    animate(
                                        el,
                                        { x: [50, 0], opacity: [0, 1] },
                                        { duration: 0.6, delay: 1.2, ease: "easeOut" }
                                    );
                                },
                                { amount: "some" }
                            );
                        }}
                        type="email"
                        placeholder="Enter your email"
                        required
                        name="email"
                        class="flex-1 rounded-md border-[0.5px] border-gray-400 bg-white p-3 opacity-0 outline-none dark:border-white/90 dark:bg-darkHover/30"
                    />
                </div>

                <textarea
                    ref={(el) => {
                        inView(
                            el,
                            () => {
                                animate(
                                    el,
                                    { y: [100, 0], opacity: [0, 1] },
                                    { duration: 0.6, delay: 1.3, ease: "easeOut" }
                                );
                            },
                            { amount: "some" }
                        );
                    }}
                    rows={6}
                    placeholder="Enter your message"
                    required
                    name="message"
                    class="mb-6 w-full rounded-md border-[0.5px] border-gray-400 bg-white p-4 opacity-0 outline-none dark:border-white/90 dark:bg-darkHover/30"
                />

                <button
                    type="submit"
                    disabled={isSubmitting()}
                    onMouseEnter={(e) => {
                        animate(
                            e.currentTarget,
                            { scale: 1.05 },
                            { duration: 0.3, ease: "easeOut" }
                        );
                    }}
                    onMouseLeave={(e) => {
                        animate(
                            e.currentTarget,
                            { scale: 1 },
                            { duration: 0.3, ease: "easeOut" }
                        );
                    }}
                    class="mx-auto flex w-max cursor-pointer items-center justify-between gap-2 rounded-full bg-black/80 px-8 py-3 text-white transition duration-150 hover:bg-black disabled:opacity-60 dark:border-[0.5px] dark:bg-transparent dark:hover:bg-darkHover"
                >
                    {isSubmitting() ? "Sending..." : "Send message"}
                    <img
                        src={assets.right_arrow_white}
                        alt="right white arrow"
                        class="w-4"
                    />
                </button>

                <Show when={resultMessage()}>
                    <p
                        class={`mt-4 text-center font-outfit text-sm ${isSuccess()
                                ? "text-green-700 dark:text-green-400"
                                : "text-red-600 dark:text-red-400"
                            }`}
                    >
                        {resultMessage()}
                    </p>
                </Show>
            </form>
        </section>
    );
}