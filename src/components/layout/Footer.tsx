import { Container } from "@/components/ui/Container";

export function Footer({ text }: { text: string }) {
  return (
    <footer className="border-t border-border py-8">
      <Container>
        <p className="text-sm text-muted">{text}</p>
      </Container>
    </footer>
  );
}
