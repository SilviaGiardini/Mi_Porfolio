import { useEffect, useRef } from "react";
import type { Project } from "../../data/projects";

type ProjectMediaProps = {
  project: Project;
};

function ProjectMedia({ project }: ProjectMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !project.videoMp4) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            void video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [project.videoMp4]);

  if (!project.image) return null;

  if (!project.videoMp4) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt ?? project.title}
        className="project-image mb-3"
        loading="lazy"
      />
    );
  }

  return (
    <video
      ref={videoRef}
      className="project-image mb-3"
      poster={project.image}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`Demo de ${project.title}`}
    >
      {project.videoWebm && (
        <source src={project.videoWebm} type="video/webm" />
      )}
      <source src={project.videoMp4} type="video/mp4" />
    </video>
  );
}

export default ProjectMedia;
