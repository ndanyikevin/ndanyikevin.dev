import { For } from "solid-js";
import { animate, inView } from "motion";
import { assets, infoList, toolsData } from "~/assets/assets";

interface AboutProps {
    isDarkMode: boolean;
}

export default function About(props: AboutProps) {
    return (
        <div
            id="about"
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
                                { opacity: [0, 1], y: [-20, 0] },
                                { duration: 0.5, delay: 0.3, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="mb-2 text-center font-ovo text-lg opacity-0"
            >
                Introduction
            </h4>

            <h2
                ref={(el) => {
                    inView(
                        el,
                        () => {
                            animate(
                                el,
                                { opacity: [0, 1], y: [-20, 0] },
                                { duration: 0.5, delay: 0.5, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="text-center font-ovo text-5xl opacity-0"
            >
                About me
            </h2>

            <div
                ref={(el) => {
                    inView(
                        el,
                        () => {
                            animate(
                                el,
                                { opacity: [0, 1] },
                                { duration: 0.8, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="my-20 flex w-full flex-col items-center gap-20 opacity-0 lg:flex-row"
            >
                {/* Profile / Feature Image */}
                <div
                    ref={(el) => {
                        inView(
                            el,
                            () => {
                                animate(
                                    el,
                                    { opacity: [0, 1], scale: [0.9, 1] },
                                    { duration: 0.6, ease: "easeOut" }
                                );
                            },
                            { amount: "some" }
                        );
                    }}
                    class="w-64 max-w-none rounded-3xl opacity-0 sm:w-80"
                >
                    <img
                        src={assets.user_image}
                        alt="ndanyikevin about image"
                        class="w-full rounded-3xl"
                    />
                </div>

                {/* Bio, Info Cards, and Tools */}
                <div
                    ref={(el) => {
                        inView(
                            el,
                            () => {
                                animate(
                                    el,
                                    { opacity: [0, 1] },
                                    { duration: 0.6, delay: 0.8, ease: "easeOut" }
                                );
                            },
                            { amount: "some" }
                        );
                    }}
                    class="flex-1 opacity-0"
                >
                    <p class="mb-10 max-w-2xl font-ovo text-lg">
                        I am a ReactJS developer with 5 years of experience building dynamic,
                        high-performance web applications using modern front-end
                        frameworks. I specialize in creating intuitive user interfaces and
                        collaborating closely with cross-functional teams to deliver
                        impactful digital products.
                    </p>

                    <ul
                        ref={(el) => {
                            inView(
                                el,
                                () => {
                                    animate(
                                        el,
                                        { opacity: [0, 1] },
                                        { duration: 0.8, delay: 0.1, ease: "easeOut" }
                                    );
                                },
                                { amount: "some" }
                            );
                        }}
                        class="grid max-w-2xl grid-cols-1 gap-6 opacity-0 sm:grid-cols-3"
                    >
                        <For each={infoList}>
                            {(item) => (
                                <li
                                    onMouseEnter={(e) => {
                                        animate(
                                            e.currentTarget,
                                            { scale: 1.05 },
                                            { duration: 0.15, ease: "easeOut" }
                                        );
                                    }}
                                    onMouseLeave={(e) => {
                                        animate(
                                            e.currentTarget,
                                            { scale: 1 },
                                            { duration: 0.15, ease: "easeOut" }
                                        );
                                    }}
                                    class="cursor-pointer rounded-xl border-[0.5px] border-gray-400 p-6 transition duration-150 hover:-translate-y-1 hover:bg-lightHover hover:shadow-black dark:border-white dark:hover:bg-darkHover dark:hover:shadow-white"
                                >
                                    <img
                                        src={props.isDarkMode ? item.iconDark : item.icon}
                                        alt={item.title}
                                        class="mt-3 w-7"
                                    />
                                    <h3 class="my-4 font-semibold text-gray-700 dark:text-white">
                                        {item.title}
                                    </h3>
                                    <p class="text-sm text-gray-600 dark:text-white/80">
                                        {item.description}
                                    </p>
                                </li>
                            )}
                        </For>
                    </ul>

                    <h4
                        ref={(el) => {
                            inView(
                                el,
                                () => {
                                    animate(
                                        el,
                                        { opacity: [0, 1], y: [20, 0] },
                                        { duration: 0.5, delay: 1.3, ease: "easeOut" }
                                    );
                                },
                                { amount: "some" }
                            );
                        }}
                        class="my-6 font-ovo text-gray-700 opacity-0 dark:text-white/80"
                    >
                        Tools I use
                    </h4>

                    <ul
                        ref={(el) => {
                            inView(
                                el,
                                () => {
                                    animate(
                                        el,
                                        { opacity: [0, 1] },
                                        { duration: 0.6, delay: 1.5, ease: "easeOut" }
                                    );
                                },
                                { amount: "some" }
                            );
                        }}
                        class="flex items-center gap-3 opacity-0 sm:gap-5"
                    >
                        <For each={toolsData}>
                            {(tool) => (
                                <li
                                    onMouseEnter={(e) => {
                                        animate(
                                            e.currentTarget,
                                            { scale: 1.1 },
                                            { duration: 0.15, ease: "easeOut" }
                                        );
                                    }}
                                    onMouseLeave={(e) => {
                                        animate(
                                            e.currentTarget,
                                            { scale: 1 },
                                            { duration: 0.15, ease: "easeOut" }
                                        );
                                    }}
                                    class="flex aspect-square w-12 cursor-pointer items-center justify-center rounded-lg border border-gray-400 transition duration-150 hover:-translate-y-1 sm:w-14"
                                >
                                    <img src={tool} alt="tool" class="w-5 sm:w-7" />
                                </li>
                            )}
                        </For>
                    </ul>
                </div>
            </div>
        </div>
    );
}