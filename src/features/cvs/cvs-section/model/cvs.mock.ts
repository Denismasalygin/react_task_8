import type { Cv } from "./cvs.types";

export function getInitialCvsMock(employeeEmail: string): Cv[] {
  return [
    {
      id: "cv-1",
      name: "Software Engineer with 5+ years of experience",
      education: "Computer Systems Design",
      description:
        "Highly motivated and experienced Software Engineer with 5+ years of proven success in leading and developing robust and scalable applications. Adept at leveraging React, Node.js, Three.js, and WebGL to create innovative and visually appealing user interfaces. Possesses strong leadership and mentoring skills, effectively guiding junior developers and fostering a collaborative team environment. Adept at architecting complex systems, ensuring efficient performance, and adhering to best practices. Passionate about delivering high-quality solutions and contributing to the success of dynamic projects.",
      employeeEmail,
    },
    {
      id: "cv-2",
      name: "Software Engineer with 5+ years of experience",
      education: "Computer Systems Design",
      description:
        "Highly motivated and experienced Software Engineer with 5+ years of experience in designing and developing complex software solutions. Adept at utilizing cutting-edge technologies such as React and Node.js to create user-friendly and scalable applications. Possesses a strong understanding of Computer Systems Design principles and methodologies. A results-oriented individual with a passion for delivering high-quality work and exceeding expectations. A strong team leader and mentor with a proven ability to guide and motivate others to achieve shared goals. Seeking a challenging and rewarding Software Engineer position where I can leverage my skills and experience to contribute to the success of a dynamic and innovative organization.",
      employeeEmail,
    },
  ];
}
