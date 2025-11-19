import { useEffect, useRef } from "react";
import "./Carousel3D.css";
import { initCarousel } from "./carouselLogic";
interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
}

interface Carousel3DProps {
  projects: Project[];
}

export default function Carousel3D({ projects }: Carousel3DProps) {
  const carouselRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (carouselRef.current) {
      initCarousel(carouselRef.current);
    }
  }, []);

  return (
    <div className="carousel" ref={carouselRef}>
      {projects.map((project: Project, idx: number) => (
        <div key={idx} className="carousel-image">
          <img src={project.image} alt={project.title} />
        </div>
      ))}
    </div>
  );
}
