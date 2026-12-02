export default function Content({ title, content, author, date }) {
    return (
        <article className="w-full text-center">
            <h1 className="text-3xl font-bold pb-4">{title}</h1>
            <p className="pb-4">{content}</p>
            {author && (
                <p>
                    <strong>Author: {author}</strong>
                </p>
            )}
            {date && (
                <p>
                    <strong>Date: {date}</strong>
                </p>
            )}
        </article>
    );
}