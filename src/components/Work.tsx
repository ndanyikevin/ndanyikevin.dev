import { For } from "solid-js";
import { animate, inView } from "motion";
import { assets, workData } from "~/assets/assets";

interface WorkProps {
    isDarkMode?: boolean;
}

export default function Work(props: WorkProps) {
    return (
        <section
            id="work"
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
            class="w-full scroll-mt-20 px-[12%] py-10 opacity-0"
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
                My Portfolio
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
                My latest work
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
                My latest work spans full-stack web platforms, multi-tenant ERPs, and
                production AI systems—combining SolidJS, React, TypeScript, and Python to
                deliver reliable, high-performance user experiences.
            </p>

            <div
                ref={(el) => {
                    inView(
                        el,
                        () => {
                            animate(
                                el,
                                { opacity: [0, 1] },
                                { duration: 0.9, delay: 0.6, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="grid grid-cols-auto gap-5 opacity-0 dark:text-black"
            >
                <For each={workData}>
                    {(project) => (
                        <div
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
                            class="group relative aspect-square cursor-pointer rounded-lg bg-cover bg-center bg-no-repeat"
                            style={{ "background-image": `url(${project.bgImage})` }}
                        >
                            <div class="absolute bottom-5 left-1/2 flex w-10/12 -translate-x-1/2 items-center justify-between rounded-md bg-white px-5 py-3 duration-150 group-hover:bottom-7">
                                <div>
                                    <h2 class="font-semibold">{project.title}</h2>
                                    <p class="text-sm text-gray-700">{project.description}</p>
                                </div>
                                <div class="flex aspect-square w-9 items-center justify-center rounded-full border border-black shadow-[1px_1px_0_#000] transition group-hover:bg-lime-300">
                                    <img
                                        src={assets.send_icon}
                                        alt="send icon image"
                                        class="w-5"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </For>
            </div>

            <a
                href="/"
                ref={(el) => {
                    inView(
                        el,
                        () => {
                            animate(
                                el,
                                { opacity: [0, 1] },
                                { duration: 1.1, delay: 0.5, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="mx-auto my-20 flex w-max items-center justify-center gap-2 rounded-full border-[0.5px] border-gray-700 px-10 py-3 text-gray-700 opacity-0 duration-150 hover:bg-lightHover dark:border-white dark:text-white dark:hover:bg-darkHover"
            >
                Show More
                <img
                    src={
                        props.isDarkMode
                            ? assets.right_arrow_bold_dark
                            : assets.right_arrow_bold
                    }
                    alt="right arrow"
                    class="w-4"
                />
            </a>
        </section>
    );
}