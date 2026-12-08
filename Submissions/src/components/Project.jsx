import { useParams } from "react-router-dom";
import ExerciseSwitcher from "./ExerciseSwitcher";

export const projects = import.meta.glob(
  ["../Classwork/*.jsx", "../Homework/*.jsx"],
  { eager: true, import: "default" }
);

function Project() {
  const { category, file } = useParams();

  const Component = projects[`../${category}/${file}`];

  return (
    <>
      <ExerciseSwitcher projects={projects} />

      {Component ? (
        <Component key={`${category}/${file}`} />
      ) : (
        <p>File not found</p>
      )}
    </>
  );
}

export default Project;