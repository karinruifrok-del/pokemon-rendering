import styled from 'styled-components';

export const Nav = styled.nav`
  display: flex;
    align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background-color: #e3350d;
`;

export const Titel = styled.h1` 
  color: white;
  font-size: 1.2rem;
  font-weight: 700;
  margin: 0;
`

const NavLinks = styled.div`
  display: flex;
  gap: 1.5rem;
`;

export const NavLink = styled.a`
  color: #fff;
  text-decoration: none;

  &:hover {
    color: #ffcb05;
  }
`;

type NavbarLinkType = {
  title: string;
  href: string;
};

const NAVBAR_LINKS: NavbarLinkType[] = [
  { title: "Home", href: "/" },
  { title: "Pokémon", href: "/pokemon" },
  { title: "Profile", href: "/profile" },
];

export default function NavBar() {
  return (
    <Nav>
      <Titel>Pokémon Application</Titel>
      <NavLinks>
        {NAVBAR_LINKS.map((navLink) => (
          <NavLink key={navLink.href} href={navLink.href}>
            {navLink.title}
          </NavLink>
        ))}
      </NavLinks>
    </Nav>
  );
}