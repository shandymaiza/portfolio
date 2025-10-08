import { ExternalLink, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";


const projects = [
  {
    id: 1,
    title: "Laundry Express: Laundry Service Sales Application",
    description: "A web-based laundry application that provides an intuitive interface for users and an easy way for owners to manage their services. The system enables adding, editing, and deleting laundry options, while automatically calculating the total price based on selected services.",
    images: [
      "/projects/Picture1.png",
      "/projects/Picture2.png",
      "/projects/Picture4.png",
      "/projects/project5.jpeg",
    ],
    tags: ["UI/UX Designer"],
  },
  {
    id: 2,
    title: "Glowink: Web-Based Skincare Sales Application",
    description: "A user-friendly web application for skincare sales, where sellers can manage their products and customers can easily explore and purchase their favorite skincare items.",
    images: [
      "/projects/Picture6.jpg",
      "/projects/Picture7.jpg",
      "/projects/Picture8.jpg",
      "/projects/Picture9.jpg",
      "/projects/Picture10.jpg",
    ],
    tags: ["UI/UX Designer", "File Manager"],
  },
  {
    id: 3,
    title: "Notulain: Automated Meeting Transcription & Minutes",
    description: "Web application that leverages artificial intelligence to transcribe, identify, and summarize meeting conversations. It converts audio recordings into text, distinguishes between speakers, and produces clear, well-structured summaries for easier review.",
    images: [
      "/projects/project12.png",
      "/projects/project13.png",
      "/projects/project14.png",
      "/projects/picture15.jpg",
    ],
    tags: ["Front-end Developer", "Back-end Developer"],
  },
  {
    id: 4,
    title: "PestDetection: Artificial Intelligence-Based Pest Detection Application Using Images",
    description: "A website-based application that provides a platform for users to detect pests on plants through AI-based image analysis for plant hobbyists, as well as providing effective and easily accessible pest management solutions.",
    images: [
      "/projects/project16.png",
      "/projects/project17.png",
      "/projects/project18.png",
      "/projects/project19.png",
      "/projects/project20.png",
    ],
    tags: ["Front-end Developer", "Back-end Developer","AI Trainee"],
  },
];

export const ProjectsSection = () => {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const handleOpen = (projectIndex, imageIndex) => {
    setSelectedProjectIndex(projectIndex);
    setSelectedImageIndex(imageIndex);
  };

  const handleClose = () => {
    setSelectedProjectIndex(null);
    setSelectedImageIndex(0);
  };

  const handlePrev = () => {
    setSelectedImageIndex((prev) =>
      prev === 0
        ? projects[selectedProjectIndex].images.length - 1
        : prev - 1
    );
  };

  const handleNext = () => {
    setSelectedImageIndex((prev) =>
      prev === projects[selectedProjectIndex].images.length - 1
        ? 0
        : prev + 1
    );
  };

  const selectedProject =
    selectedProjectIndex !== null ? projects[selectedProjectIndex] : null;

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of the featured projects I developed during my studies at Batam State Polytechnic.
        </p>

        {/* GRID PROJECTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, projectIndex) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              {/* Menampilkan gambar pertama */}
              <div
                className="h-48 overflow-hidden cursor-pointer"
                onClick={() => handleOpen(projectIndex, 0)}
              >
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6 text-left">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-teal-500 text-xl font-bold mb-1">{project.title}</h3>
                <p className="text-muted-foreground  mb-4 text-semibold text-justify">
                  {project.description}
                </p>

                {/* Thumbnail images */}
                <div className="flex gap-2 mt-3">
                  {project.images.slice(1).map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`${project.title} ${i}`}
                      onClick={() => handleOpen(projectIndex, i + 1)}
                      className="w-12 h-12 object-cover rounded-md cursor-pointer hover:opacity-80"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL POP-UP */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-white hover:text-primary"
          >
            <X size={28} />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-6 text-white hover:text-primary"
          >
            <ChevronLeft size={40} />
          </button>

          <div className="max-w-3xl w-full px-4">
            <img
              src={selectedProject.images[selectedImageIndex]}
              alt={selectedProject.title}
              className="w-full h-auto rounded-lg shadow-lg object-contain"
            />
            <div className="text-center mt-4 text-white">
              <h3 className="text-2xl font-semibold">
                {selectedProject.title}
              </h3>
              <p className="text-muted-foreground">
                {selectedProject.description}
              </p>
              <p className="mt-2 text-sm opacity-80">
                Gambar {selectedImageIndex + 1} / {selectedProject.images.length}
              </p>
            </div>
          </div>

          <button
            onClick={handleNext}
            className="absolute right-6 text-white hover:text-primary"
          >
            <ChevronRight size={40} />
          </button>
        </div>
      )}
    </section>
  );
};