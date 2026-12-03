import type { CoursePart } from "../types.tsx";
import Part from "./Part.tsx";

interface ContentProps {
  courseParts: CoursePart[];
}


const Content = (props: ContentProps) => {
    return (    
    <>
        {props.courseParts.map(part => <Part key={part.name} part={part} />)}
    </>
    )
}

export default Content;
