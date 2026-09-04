import styled from 'styled-components';

const Error = styled.p`
  text-align: center;
  padding: 1.5rem;
  font-size: 1.5rem;
  color: red;
`;

export default function ErrorState({ error }: { error: string }) {
    return (
        <Error>
            {error}
        </Error>
    );
}