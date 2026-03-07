

interface LinkProps {
    title: string;
    link: string;
}

export default function Link(props: LinkProps) {

    return (
        <a href={props.link}>{props.title}</a>
    );
}
