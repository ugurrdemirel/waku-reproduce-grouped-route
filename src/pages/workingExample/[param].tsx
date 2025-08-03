import { PageProps } from "waku/router";

export default function WorkingExamplePage(props: PageProps<"/workingExample/[param]">) {
    return (
        <div>
            <h1>Working Example Page</h1>
            <p>This is a placeholder for the working example content.</p>
            <p>Param: {props.param}</p>
        </div>
    );
}