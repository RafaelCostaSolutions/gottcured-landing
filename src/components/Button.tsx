type ButtonProps = {
    label: string;
    href: string;
};

export default function Button({ label, href }: ButtonProps) {
    return (
        <a
            href={href}
            className="button"
        >
            {label}
        </a>
    );
}