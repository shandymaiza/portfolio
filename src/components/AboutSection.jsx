import { Code, Server, Palette, User, Briefcase } from "lucide-react";

export const AboutSection = () => {
    return (
    <section id="about" className="py-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                About <span className="text-primary"> Me</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h3 className="text-2xl font-semibold">
                        Aspiring Web Developer
                    </h3>
                    <p className="text-muted-foreground text-justify">
                        An Informatics Engineering student who loves exploring technology and constantly learning new things. 
                        I have taken part in several academic projects that enhanced my teamwork and analytical skills, 
                        and these experiences have inspired me to build solutions that are practical, efficient, and user-focused.
                    </p>
                    <p className="text-muted-foreground text-justify">
                        Throughout my studies, I have gained hands-on experience collaborating with others and working with web technologies 
                        such as HTML, CSS, and JavaScript. I'm now seeking an internship opportunity to apply my skills, contribute to real projects, 
                        and continue developing as a professional in the tech industry.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                        <a href="#contact" className="cosmic-button">
                            My Contact
                        </a>

                        <a href="#contact" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">
                            Download CV
                        </a>
                    </div>
                </div>
                
                {/* card (kolom kanan*/}
                <div className="grid grid-cols-1 gap-6">
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                              <Code className="h-6 w-6 text-primary" />
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">Web Development</h4>
                                <p className="text-muted-foreground text-justify">
                                    Building and maintaining responsive websites using both front-end and back-end technologies. 
                                    Experienced in developing functional interfaces and managing data flow between client and server. 
                                    Also participated in AI training programs to expand understanding of intelligent systems.

                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                              <User className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">Project Management</h4>
                                <p className="text-muted-foreground text-justify">
                                    Assisted in coordinating small academic projects by managing tasks,
                                    communicating goals, and helping the team stay organized. 
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="gradient-border p-6 card-hover ">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                              <Briefcase className="h-6 w-6 text-primary"/>
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">UI/UX Designer</h4>
                                <p className="text-muted-foreground text-justify">
                                    Contributed to designing simple and user-friendly interfaces for web projects. 
                                    Focused on creating layouts that balance functionality with aesthetic appeal and usability.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);
};