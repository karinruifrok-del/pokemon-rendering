import styled from 'styled-components';

const Loading = styled.p`
  text-align: center;
  padding: 1.5rem;
  font-size: 1.5rem;
  color: #666;
`;

export default function LoadingState() {
    return (
        <Loading>
            Loading...
        </Loading>
    );
}