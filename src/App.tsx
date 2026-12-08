import { PageWrapper, Heading, Body, NavLink } from './core/ui';

export default function App() {
  return (
    <PageWrapper>
      <Heading>Pan de Luna</Heading>
      <Body>Handmade bread, baked fresh every morning in the heart of Madrid</Body>
      <NavLink href="/mocca-test-4/">Home</NavLink>
    </PageWrapper>
  );
}
