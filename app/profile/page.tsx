import { IntroSection, Name, PageTitle, ProfileContainer, Role, Section, SectionText, SectionTitle } from "../components/ProfileStyle";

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