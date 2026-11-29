import { SiGithub, SiX } from "@icons-pack/react-simple-icons"

const socials = [
    {
        href: "https://github.com/gilbertmunuotz",
        label: "GitHub profile",
        Icon: SiGithub,
        title: "GitHub",
    },
    {
        href: "https://x.com/gilbertmunuotz",
        label: "X profile",
        Icon: SiX,
        title: "X",
    },
]

export default function Footer() {
    return (
        <footer className="border-t border-border">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8 lg:px-12">
                <p>© {new Date().getFullYear()} All rights reserved.</p>

                <ul className="flex items-center gap-1">
                    {socials.map(({ href, label, Icon, title }) => (
                        <li key={href}>
                            <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-brand"
                            >
                                <Icon title={title} size={20} />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    )
}