import Content from './Content.jsx'
import Comments from './Comments.jsx'

export default function BlogPost({ post }) {
    return (
        <div className="my-8 px-4 pb-8">
            <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 rounded-xl bg-white p-8 shadow-md sm:p-10">
                <Content
                    title={post.title}
                    content={post.content}
                    author={post.author}
                    date={post.date}
                />
                <Comments postId={post.id} />
            </main>
        </div>
    );
}