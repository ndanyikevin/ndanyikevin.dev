import { createSignal, For, Show } from "solid-js";
import { animate, inView } from "motion";
import { serviceData } from "~/assets/assets";

interface ServicesProps {
    isDarkMode?: boolean;
}

export default function Services(props: ServicesProps) {
    const [expandedCards, setExpandedCards] = createSignal<Record<number, boolean>>({});

    const toggleDescription = (index: number) => {
        setExpandedCards((prev) => ({
            ...prev,
            [index]: !prev[index],
        }));
    };

    return (
        <section
            id="services"
            data-dark={props.isDarkMode ? "true" : "false"}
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
                                { duration: 0.8, delay: 0.1, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="mb-2 text-center font-ovo text-lg opacity-0"
            >
                What I offer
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
                My Services
            </h2>

            <p
                ref={(el) => {
                    inView(
                        el,
                        () => {
                            animate(
                                el,
                                { opacity: [0, 1] },
                                { duration: 0.5, delay: 0.7, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="mx-auto mt-5 mb-12 max-w-2xl text-center font-ovo text-lg opacity-0"
            >
                I offer professional web and mobile app development services using modern
                technologies like Next.js, React Native, and Prisma to build efficient,
                scalable digital solutions.
            </p>

            <div
                ref={(el) => {
                    inView(
                        el,
                        () => {
                            animate(
                                el,
                                { opacity: [0, 1] },
                                { duration: 0.5, delay: 0.5, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="my-10 grid grid-cols-1 gap-6 opacity-0 sm:grid-cols-2 lg:grid-cols-4"
            >
                <For each={serviceData}>
                    {(service, index) => {
                        const words = service.description.split(" ");
                        const hasMore = words.length > 6;
                        const truncated =
                            words.slice(0, 6).join(" ") + (hasMore ? "..." : "");
                        const isExpanded = () => Boolean(expandedCards()[index()]);

                        return (
                            <div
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
                                class="cursor-pointer rounded-xl border-[0.5px] border-gray-400 p-6 transition duration-150 hover:-translate-y-1 hover:bg-lightHover hover:shadow-black dark:bg-darkHover dark:hover:bg-darkHover dark:hover:shadow-white"
                            >
                                <img
                                    src={service.icon}
                                    alt={`${service.title} icon`}
                                    class="w-10"
                                />
                                <h3 class="my-4 text-lg text-gray-700 dark:text-white">
                                    {service.title}
                                </h3>
                                <p class="text-sm leading-5 text-gray-600 dark:text-white/80">
                                    {isExpanded() ? service.description : truncated}
                                </p>
                                <Show when={hasMore}>
                                    <button
                                        type="button"
                                        class="mt-2 flex cursor-pointer items-center gap-2 text-sm font-bold hover:underline"
                                        onClick={() => toggleDescription(index())}
                                    >
                                        {isExpanded() ? "Show less" : "Read more"}
                                    </button>
                                </Show>
                            </div>
                        );
                    }}
                </For>
            </div>
        </section>
    );
}