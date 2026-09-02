import styled from 'styled-components';

export const ProfileContainer = styled.main`
  max-width: 700px;
  margin: 2rem auto;
  padding: 2rem;
`;

export const PageTitle = styled.h1`
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: #1a1a1a;
`;

export const IntroSection = styled.div`
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid #e3350d;
`;

export const Name = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 0.25rem;
  color: #1a1a1a;
`;

export const Role = styled.p`
  font-size: 1.1rem;
  color: #666;
  font-weight: 500;
`;

export const Section = styled.div`
  margin-bottom: 2rem;
`;

export const SectionTitle = styled.h2`
  font-size: 1.3rem;
  margin-bottom: 0.75rem;
  color: #e3350d;
`;

export const SectionText = styled.p`
  line-height: 1.6;
  color: #333;
  margin-bottom: 0.5rem;
`;

export default function ProfilePage() {
    return (
        <ProfileContainer>
            <PageTitle>Profile</PageTitle>

            <IntroSection>
                <Name>Karin Ruifrok</Name>
                <Role>Frontend internship at Framna</Role>
            </IntroSection>

            <Section>
                <SectionTitle>About Me</SectionTitle>
                <SectionText>
                    I am a software development student at the HvA. I currently have an
                    internship as a frontend developer at Framna. I enjoy learning to
                    create responsive and user-friendly web applications.
                </SectionText>
            </Section>

            <Section>
                <SectionTitle>Interests</SectionTitle>
                <SectionText>I like to go to the gym and run. Now and then I like to read a book. I realy like to go on vacations to explore new places in nature. I really want to travel with a van and go to the mountains or Scotland</SectionText>
            </Section>
        </ProfileContainer>
    );
}