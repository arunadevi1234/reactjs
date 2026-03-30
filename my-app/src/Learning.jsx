import { useState } from "react";

function Learning() {

  
  const [user, setUser] = useState({
    name: "Cherry",
    topic1: "React JS",
    topic2: "JavaScript",
    topic3: "Git & GitHub",
    topic4: "Node JS",
    topic5: "AI Basics"
  });

  return (
    <>
      <h2>Name: {user.name}</h2>
      <p>Learning: {user.topic1}</p>
      <p>Learning: {user.topic2}</p>
      <p>Learning: {user.topic3}</p>
      <p>Learning: {user.topic4}</p>
      <p>Learning: {user.topic5}</p>

      
      <button onClick={() => {
        setUser({
          name: "Aruna",
           topic1: "Advanced React",
           topic2: "TypeScript",
           topic3: "MongoDB",
           topic4: "Express JS",
           topic5: "Machine Learning"
        });
      }}>
        Update Learning
      </button>
    </>
  );
}

export default Learning;