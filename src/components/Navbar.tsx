import { createSignal, type Setter } from "solid-js";
import { animate } from "motion";
import { assets } from "~/assets/assets";

interface NavbarProps {
    isDarkMode: boolean;
    setIsDarkMode: Setter<boolean>;
}

export default function Navbar(props: NavbarProps) {
    const [isScroll, setIsScroll] = createSignal(false);
    const [menuOpen, setMenuOpen] = createSignal(false);
    let sideMenuRef!: HTMLUListElement;

    const openMenu = () => {
        setMenuOpen(true);
        if (sideMenuRef) {
            animate(
                sideMenuRef,
                { x: [0, -256] },
                { duration: 0.3, ease: "easeOut" }
            );
        }
    };

    const closeMenu = () => {
        setMenuOpen(false);
        if (sideMenuRef) {
            animate(
                sideMenuRef,
                { x: [-256, 0] },
                { duration: 0.25, ease: "easeInOut" }
            );
        }
    };

    return (
        <>
            {/* Top gradient background (hidden in dark mode) */}
            <div class="fixed top-0 right-0 -z-10 w-11/12 translate-y-[-80%] dark:hidden">
                <img
                    src={assets.header_bg_color}
                    alt="background gradient"
                    class="w-full"
                />
            </div>

            <nav
                ref={() => {
                    const handleScroll = () => {
                        setIsScroll(window.scrollY > 50);
                    };

                    handleScroll();
                    window.addEventListener("scroll", handleScroll, { passive: true });
                    return () => window.removeEventListener("scroll", handleScroll);
                }}
                class={`fixed z-50 flex w-full items-center justify-between px-5 py-4 transition-colors duration-300 lg:px-8 xl:px-[8%] ${isScroll()
                        ? "bg-white/50 shadow-sm backdrop-blur-lg dark:bg-darkTheme/80 dark:shadow-white/20"
                        : ""
                    }`}
            >
                <a href="#top">
                    <img
                        src={props.isDarkMode ? assets.logo_dark : assets.logo}
                        class="mr-14 w-28 cursor-pointer"
                        alt="ndanyikevin"
                    />
                </a>

                {/* Desktop Navigation */}
                <ul
                    class={`hidden items-center gap-6 rounded-full px-12 py-3 md:flex lg:gap-8 ${isScroll()
                            ? ""
                            : "bg-white/50 shadow-sm dark:border dark:border-white/50 dark:bg-transparent"
                        }`}
                >
                    <li class="font-ovo">
                        <a href="#top">Home</a>
                    </li>
                    <li>
                        <a href="#about" class="font-ovo">
                            About Me
                        </a>
                    </li>
                    <li class="font-ovo">
                        <a href="#services">Services</a>
                    </li>
                    <li class="font-ovo">
                        <a href="#work">My Work</a>
                    </li>
                    <li class="font-ovo">
                        <a href="#contact">Contact Me</a>
                    </li>
                </ul>

                {/* Right Controls */}
                <div class="flex items-center gap-4">
                    <button
                        type="button"
                        aria-label="Toggle dark mode"
                        onClick={() => props.setIsDarkMode((prev) => !prev)}
                        class="cursor-pointer"
                    >
                        <img
                            src={props.isDarkMode ? assets.sun_icon : assets.moon_icon}
                            alt={props.isDarkMode ? "sun icon" : "moon icon"}
                            class="w-6"
                        />
                    </button>

                    <a
                        href="#contact"
                        class="ml-4 hidden items-center gap-3 rounded-full border border-gray-500 px-4 py-2.5 font-ovo transition hover:bg-lightHover lg:flex dark:border-white/50 dark:hover:bg-darkHover"
                    >
                        Contact
                        <img
                            src={
                                props.isDarkMode ? assets.arrow_icon_dark : assets.arrow_icon
                            }
                            class="w-3"
                            alt="arrow icon"
                        />
                    </a>

                    <button
                        type="button"
                        aria-label="Open menu"
                        class="ml-3 block cursor-pointer md:hidden"
                        onClick={openMenu}
                    >
                        <img
                            src={props.isDarkMode ? assets.menu_white : assets.menu_black}
                            alt="menu icon"
                            class="w-6"
                        />
                    </button>
                </div>

                {/* Backdrop for Mobile Drawer */}
                {menuOpen() && (
                    <div
                        onClick={closeMenu}
                        class="fixed inset-0 z-40 bg-black/20 backdrop-blur-xs md:hidden"
                    />
                )}

                {/* Mobile Drawer */}
                <ul
                    ref={sideMenuRef}
                    class="fixed top-0 -right-64 bottom-0 z-50 flex h-screen w-64 flex-col gap-4 bg-rose-50 px-10 py-20 md:hidden dark:bg-darkHover dark:text-white"
                >
                    <button
                        type="button"
                        aria-label="Close menu"
                        class="absolute top-6 right-6 cursor-pointer"
                        onClick={closeMenu}
                    >
                        <img
                            src={props.isDarkMode ? assets.close_white : assets.close_black}
                            alt="close icon"
                            class="w-5"
                        />
                    </button>

                    <li class="font-ovo" onClick={closeMenu}>
                        <a href="#top">Home</a>
                    </li>
                    <li onClick={closeMenu}>
                        <a href="#about" class="font-ovo">
                            About Me
                        </a>
                    </li>
                    <li class="font-ovo" onClick={closeMenu}>
                        <a href="#services">Services</a>
                    </li>
                    <li class="font-ovo" onClick={closeMenu}>
                        <a href="#work">My Work</a>
                    </li>
                    <li class="font-ovo" onClick={closeMenu}>
                        <a href="#contact">Contact Me</a>
                    </li>
                </ul>
            </nav>
        </>
    );
}