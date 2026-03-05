import { Button } from "@/shared/components/ui/button";
import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();
  let errorMessage: string;

  if (isRouteErrorResponse(error)) {
    // error is type `ErrorResponse`
    errorMessage = error.statusText || error.data?.message || "Unknown error";
  } else if (error instanceof Error) {
    errorMessage = error.message;
  } else if (typeof error === "string") {
    errorMessage = error;
  } else {
    console.error(error);
    errorMessage = "Unknown error";
  }

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-background text-foreground p-4">
      <div className="max-w-md w-full text-center space-y-6">
        <h1 className="text-9xl font-extrabold text-primary/20">Oops!</h1>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">Unexpected Application Error</h2>
          <p className="text-muted-foreground">
            <i>{errorMessage}</i>
          </p>
        </div>
        <div className="flex justify-center gap-4">
          <Button asChild onClick={() => window.location.reload()}>
            <span className="cursor-pointer">Reload Page</span>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/">Go Home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
