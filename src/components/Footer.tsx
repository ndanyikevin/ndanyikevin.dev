import { assets } from "~/assets/assets";

interface FooterProps {
    isDarkMode?: boolean;
}

export default function Footer(props: FooterProps) {
    return (
        <footer class="mt-20">
            <div class="text-center">
                <img
                    src={props.isDarkMode ? assets.logo_dark : assets.logo}
                    alt="logo"
                    class="mx-auto mb-2 w-36"
                />
                <a
                    href="mailto:info@ndanyikevin.dev"
                    class="mx-auto flex w-max items-center gap-2 transition hover:underline"
                >
                    <img
                        src={props.isDarkMode ? assets.mail_icon_dark : assets.mail_icon}
                        alt="email icon"
                        class="w-6"
                    />
                    info@ndanyikevin.dev
                </a>
            </div>

            <div class="mx-[10%] mt-12 border-t border-gray-400 py-6 text-center sm:flex sm:items-center sm:justify-between">
                <p>&copy; {new Date().getFullYear()} Kevin Ndanyi. All rights reserved.</p>
                <ul class="mt-4 flex items-center justify-center gap-10 sm:mt-0">
                    <li>
                        <a
                            href="https://github.com/ndanyikevin"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="transition hover:underline"
                        >
                            Github
                        </a>
                    </li>
                    <li>
                        <a
                            href="https://www.linkedin.com/in/kevin-ndanyi-1b5966b4/"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="transition hover:underline"
                        >
                            Linkedin
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    );
}