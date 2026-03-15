import { projects } from "../data/projects";

export default function Projects(){
  return(

<section id="projects" className="py-20 max-w-6xl mx-auto">

<h2 className="text-3xl font-bold text-center mb-10">
Projects
</h2>

<div className="grid md:grid-cols-3 gap-8">

{projects.map((project,i)=>(
<div
key={i}
className="bg-gray-900 p-6 rounded-xl hover:scale-105 transition"
>

<h3 className="text-xl font-bold mb-2">
{project.title}
</h3>

<p className="text-gray-400">
{project.description}
</p>

<a
href={project.link}
className="text-blue-400 mt-4 inline-block"
>
View Project →
</a>

</div>
))}

</div>

</section>

)
}