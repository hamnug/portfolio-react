import frontend_img from '../assets/frontend.svg'
import backend_img from '../assets/backend.svg'
import tools_img from '../assets/tools.svg'
import soft_skills_img from '../assets/soft_skill.svg'

export const SKILLS = [
    {
        title: "Frontend",
        icon: frontend_img,
        skills: [
            { skill: "HTML5", percentage: "80%" },
            { skill: "CSS3 (Sass/SCSS)", percentage: "90%" },
            { skill: "Javascript", percentage: "75%" },
            { skill: "React.js", percentage: "80%" },
        ],
    },
    {
        title: "Backend",
        icon: backend_img,
        skills: [
            { skill: "Node.js", percentage: "70%" },
            { skill: "Java", percentage: "65%" },
            { skill: "Kotlin", percentage: "75%" },
            { skill: "Laravel", percentage: "80%" },
        ],
    },
    {
        title: "Tools",
        icon: tools_img,
        skills: [
            { skill: "Git & Github", percentage: "85%" },
            { skill: "Visual Studio Code", percentage: "70%" },
            { skill: "Capcut", percentage: "50%" },
            { skill: "Canva", percentage: "70%" },
        ],
    },
    {
        title: "Soft Skills",
        icon: soft_skills_img,
        skills: [
            { skill: "Problem Solving", percentage: "80%" },
            { skill: "Collaboration", percentage: "85%" },
            { skill: "Attention to Detail", percentage: "75%" },
            { skill: "English Language", percentage: "80%" },
        ],
    },
]