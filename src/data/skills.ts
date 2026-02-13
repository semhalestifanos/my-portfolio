// src/data/skills.ts

// We'll use a type to define the structure of a skill
export interface Skill {
  name: string;
  icon: string; // This will be the name of the icon component from react-icons
}

// Group your skills by category for better organization
export const skillsData = {
 
  aiml: [
  { name: "Python", icon: "SiPython" },
  { name: "TensorFlow", icon: "SiTensorflow" },
  { name: "PyTorch", icon: "SiPytorch" },
  { name: "Scikit-Learn", icon: "SiScikitlearn" },
  { name: "NumPy", icon: "SiNumpy" },
  { name: "Pandas", icon: "SiPandas" },
  { name: "Matplotlib", icon: "SiPlotly" }, 
  { name: "OpenCV", icon: "SiOpencv" },
  { name: "Hugging Face", icon: "SiHuggingface" },
  ],
  frontend: [
    { name: 'Next.js', icon: 'SiNextdotjs' },
     { name: "JavaScript", icon: "SiJavascript" },
    { name: 'React', icon: 'FaReact' },
    { name: 'TypeScript', icon: 'SiTypescript' },
    { name: 'Tailwind CSS', icon: 'SiTailwindcss' },
  ],
  backend: [
    { name: 'Java Spring Boot', icon: 'SiSpring' },
    { name: 'Django', icon: 'SiDjango' },
    { name: "Python", icon: "SiPython" },
  ],
  mobile: [
    { name: 'Android', icon: 'SiAndroid' },
    { name: 'Kotlin', icon: 'SiKotlin' },
  ],
};