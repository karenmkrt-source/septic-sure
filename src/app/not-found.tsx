import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-4 py-24 text-center">
      <h1 className="text-4xl font-extrabold text-navy-900">Page Not Found</h1>
      <p className="max-w-sm text-navy-600">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Button href="/" size="lg">
        Back to Home
      </Button>
    </Container>
  );
}
