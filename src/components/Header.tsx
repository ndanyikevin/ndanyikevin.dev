import { animate, inView } from "motion";
import { assets } from "~/assets/assets";

export default function Header() {
    return (
        <header
            id="top"
            class="mx-auto flex h-screen w-11/12 max-w-3xl flex-col items-center justify-center gap-4 text-center"
        >
            {/* Profile Avatar */}
            <div
                ref={(el) => {
                    inView(
                        el,
                        () => {
                            animate(
                                el,
                                { scale: [0, 1], opacity: [0, 1] },
                                { duration: 0.8, type: "spring", stiffness: 100 }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="opacity-0"
            >
                <img
                    src={assets.profile_img}
                    alt="profile image"
                    class="w-32 rounded-full"
                />
            </div>

            {/* Greeting */}
            <h3
                ref={(el) => {
                    inView(
                        el,
                        () => {
                            animate(
                                el,
                                { y: [-30, 0], opacity: [0, 1] },
                                { duration: 0.8, delay: 0.5, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="mb-3 flex items-end gap-2 font-ovo text-xl opacity-0 md:text-2xl"
            >
                Hi!
                <img src={assets.hand_icon} class="w-6" alt="hand emoji" />
                This is Kevin Ndanyi
            </h3>

            {/* Main Headline */}
            <h1
                ref={(el) => {
                    inView(
                        el,
                        () => {
                            animate(
                                el,
                                { y: [-20, 0], opacity: [0, 1] },
                                { duration: 0.8, delay: 0.5, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="font-ovo text-3xl sm:text-6xl lg:text-[66px] opacity-0"
            >
                fullstack developer based in Nairobi, Kenya
            </h1>

            {/* Bio Summary */}
            <p
                ref={(el) => {
                    inView(
                        el,
                        () => {
                            animate(
                                el,
                                { opacity: [0, 1] },
                                { duration: 0.6, delay: 0.7, ease: "easeOut" }
                            );
                        },
                        { amount: "some" }
                    );
                }}
                class="mx-auto max-w-2xl font-ovo opacity-0"
            >
                I am a fullstack developer from Nairobi, Kenya with 5 years of experience
                in ReactJS ecosystem
            </p>

            {/* Action Buttons */}
            <div class="mt-4 flex flex-col items-center gap-4 sm:flex-row">
                <a
                    ref={(el) => {
                        inView(
                            el,
                            () => {
                                animate(
                                    el,
                                    { y: [30, 0], opacity: [0, 1] },
                                    { duration: 0.6, delay: 1, ease: "easeOut" }
                                );
                            },
                            { amount: "some" }
                        );
                    }}
                    href="#contact"
                    class="flex items-center gap-2 rounded-full border border-white bg-black px-10 py-3 text-white opacity-0 dark:bg-transparent"
                >
                    contact me
                    <img
                        src={assets.right_arrow_white}
                        alt="white right arrow"
                        class="w-4"
                    />
                </a>

                <a
                    ref={(el) => {
                        inView(
                            el,
                            () => {
                                animate(
                                    el,
                                    { y: [30, 0], opacity: [0, 1] },
                                    { duration: 0.6, delay: 1.2, ease: "easeOut" }
                                );
                            },
                            { amount: "some" }
                        );
                    }}
                    href="/sample-resume.pdf"
                    download
                    class="flex items-center gap-2 rounded-full border border-gray-500 bg-white px-10 py-3 opacity-0 dark:text-black"
                >
                    my resume
                    <img
                        src={assets.download_icon}
                        alt="download icon"
                        class="w-4"
                    />
                </a>
            </div>
        </header>
    );
}