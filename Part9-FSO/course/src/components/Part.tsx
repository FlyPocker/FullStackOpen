import type { CoursePart } from "../types.tsx";

const assertNever = (value: never): never => {
    throw new Error(`Unhandled discriminated union member: ${JSON.stringify(value)}`);
  };

const Part = (props: { part: CoursePart }) => {
    switch (props.part.kind) {
      case "basic":
        return (
          <div>
            <strong>{props.part.name}</strong>
            <div>Exercises: {props.part.exerciseCount}</div>
            <div>{props.part.description}</div>
          </div>
        );
      case "group":
        return (
          <div>
            <strong>{props.part.name}</strong>
            <div>Exercises: {props.part.exerciseCount}</div>
            <div>Group projects: {props.part.groupProjectCount}</div>
          </div>
        );
      case "background":
        return (
          <div>
            <strong>{props.part.name}</strong>
            <div>Exercises: {props.part.exerciseCount}</div>
            <div>{props.part.description}</div>
            <div>Background material: {props.part.backgroundMaterial}</div>
          </div>
        );
      case "special":
        return (
          <div>
            <strong>{props.part.name}</strong>
            <div>Exercises: {props.part.exerciseCount}</div>
            <div>{props.part.description}</div>
            <div>Requirements: {props.part.requirements.join(", ")}</div>
          </div>
        );
      default:
        return assertNever(props.part);
    }
  };

  export default Part;