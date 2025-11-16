import Navbar from "~/components/Navbar";
import type { Route } from "./+types/home";
import { resumes } from "~/constants";
import ResumeCard from "~/components/ResumeCard";



export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return  <main className="bg-[url('/images/bg-main.svg')] bg-cover">
  <Navbar/>
  <section className="main-section">
  <div className="page-heading">
  <h1>Welcome to Check Your Resume</h1>
  </div>
  </section>
  {resumes.map((resume)=>(
    <ResumeCard key={resume.id} resume={resume}/>
    
   ))}
  </main>;
}
