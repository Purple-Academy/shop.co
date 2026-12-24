import Button from "../components/Button.jsx";

export default function NotFoundPage() {
  return (
    <div className="container not-found">
      <h1 className="not-found__title">Page not found</h1>
      <Button to="/">Back to Home</Button>
    </div>
  );
}
