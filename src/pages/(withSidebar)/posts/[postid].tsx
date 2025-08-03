import { PageProps } from "waku/router";

export default function PostPage(props: PageProps<"/posts/[postid]">) {
    return (
        <div>
            <h1>Post Page</h1>
            <p>This is a placeholder for the post content.</p>
            <p>Post ID: {props.postid}</p>
        </div>
    );
}