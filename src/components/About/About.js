import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import albertImage from '../img/albert.jpg';
import ritzImage from '../img/ritz.jpg';

const AboutContainer = styled.section`
  width: 100%;
  min-height: 100vh;
  padding: 8rem 3rem 4rem;
  background: linear-gradient(135deg, #16213e 0%, #0f0f23 50%, #1a1a2e 100%);
  position: relative;
  overflow: hidden;
  
  @media (max-width: 768px) {
    padding: 6rem 2rem 4rem;
  }
`;

const AboutContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 6rem;
  
  @media (max-width: 768px) {
    margin-bottom: 4rem;
  }
`;

const SectionTitle = styled(motion.h2)`
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(3rem, 6vw, 6rem);
  font-weight: 700;
  line-height: 0.9;
  letter-spacing: -0.02em;
  margin-bottom: 2rem;
  background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const SectionSubtitle = styled(motion.p)`
  font-family: 'Inter', sans-serif;
  font-size: 1.25rem;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.6);
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;
  
  @media (max-width: 768px) {
    gap: 3rem;
  }
`;

const PersonCard = styled(motion.div)`
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 3rem;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 3rem;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, transparent 50%);
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: -1;
  }
  
  &:hover::before {
    opacity: 1;
  }
  
  &:nth-child(even) {
    grid-template-columns: 1fr 300px;
    
    .person-image {
      order: 2;
    }
    
    .person-content {
      order: 1;
    }
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    
    &:nth-child(even) {
      grid-template-columns: 1fr;
      
      .person-image {
        order: 1;
      }
      
      .person-content {
        order: 2;
      }
    }
  }
`;

const PersonImage = styled.div`
  position: relative;
  
  img {
    width: 100%;
    height: 400px;
    object-fit: cover;
    border-radius: 15px;
    border: 2px solid rgba(255, 255, 255, 0.1);
    transition: transform 0.3s ease;
  }
  
  &:hover img {
    transform: scale(1.05);
  }
  
  @media (max-width: 768px) {
    img {
      height: 300px;
    }
  }
`;

const PersonContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const PersonName = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 2rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.5rem;
  
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const PersonRole = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1.1rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 2rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
`;

const PersonBio = styled.p`
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.7;
  margin-bottom: 2rem;
`;

const SkillsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const SkillTag = styled.span`
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.9);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.15);
    border-color: rgba(255, 255, 255, 0.2);
  }
`;

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const titleVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.3,
        duration: 0.8,
        ease: "easeOut"
      }
    })
  };

  const aboutData = [
    {
      name: 'Albert Izon Luzuriaga',
      role: 'Musician & Computer Science Student',
      image: albertImage,
      bio: `Albert Izon Luzuriaga is a talented percussive worship fingerstyle guitarist and Computer Science student from the Philippines. He began his musical journey at the age of 14 when he first strummed a ukulele, sparking a passion for music. Today, he specializes in contemporary acoustic guitar covers, particularly worship songs such as "Above All" by Lenny LeBlanc, "Blessed Be Your Name" by Matt Redman, "Awesome God" by Rich Mullins, and "Praise" by Elevation Worship. Albert shares his music through platforms like YouTube, Instagram, and Facebook, where he has built a following. He has also participated in guitar contests, notably placing 2nd in the Sungha Jung 7M Contest with his cover of "Flaming." Balancing his musical talents with studies in Computer Science, Albert is open to collaborations and work opportunities in both fields.`,
      skills: ['Fingerstyle Guitar', 'Worship Music', 'Computer Science', 'YouTube Content', 'Music Production', 'React', 'JavaScript']
    },
    {
      name: 'Jan Ritz Cabansag',
      role: 'Full-Stack Developer & UX Designer',
      image: ritzImage,
      bio: `Jan Ritz Cabansag, also known as Janritz B. Cabansag, is an aspiring full-stack developer and first-year Computer Science student. He describes himself as a dreamer with ambitions to work at Google, developing applications that impact billions of users worldwide. Dedicated to proving his skills in competitive job markets, Jan is actively learning programming languages and honing his abilities in web development. His expertise includes web design using tools like Dreamweaver and Photoshop, UX/UI design (creating user flows, wireframes, prototypes, and design systems), and digital marketing strategies such as SEO and SEM. Through his personal portfolio, he showcases his determination to grow and contribute meaningfully to the tech industry.`,
      skills: ['Full-Stack Development', 'UX/UI Design', 'Digital Marketing', 'SEO/SEM', 'React', 'Node.js', 'Figma', 'Photoshop']
    }
  ];

  return (
    <AboutContainer id="about" ref={ref}>
      <AboutContent>
        <SectionHeader>
          <SectionTitle
            variants={titleVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            About Us
          </SectionTitle>
          <SectionSubtitle
            variants={titleVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            Meet the creative minds behind the innovative projects and digital experiences.
          </SectionSubtitle>
        </SectionHeader>

        <AboutGrid>
          {aboutData.map((person, index) => (
            <PersonCard
              key={person.name}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
            >
              <PersonImage className="person-image">
                <img src={person.image} alt={person.name} />
              </PersonImage>
              <PersonContent className="person-content">
                <PersonName>{person.name}</PersonName>
                <PersonRole>{person.role}</PersonRole>
                <PersonBio>{person.bio}</PersonBio>
                <SkillsContainer>
                  {person.skills.map((skill) => (
                    <SkillTag key={skill}>{skill}</SkillTag>
                  ))}
                </SkillsContainer>
              </PersonContent>
            </PersonCard>
          ))}
        </AboutGrid>
      </AboutContent>
    </AboutContainer>
  );
};

export default About;
