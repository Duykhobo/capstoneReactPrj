import { Loader2, AlertCircle, RefreshCcw, PackageOpen, CheckCircle2 } from "lucide-react";
import { Button } from "./button";


export const LoadingState = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <Loader2 className="w-10 h-10 text-primary animate-spin" />
      <div className="text-center">
        <p className="text-lg font-medium text-foreground">Loading data...</p>
        <p className="text-sm text-muted-foreground">Please wait a moment</p>
      </div>
    </div>
  );
};

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorState = ({ message = "An error has occurred", onRetry }: ErrorStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4 text-center">
      <div className="p-3 bg-destructive/10 rounded-full">
        <AlertCircle className="w-8 h-8 text-destructive" />
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-foreground">System Error</h3>
        <p className="max-w-xs text-sm text-muted-foreground mx-auto">{message}</p>
      </div>
      <Button onClick={onRetry || (() => window.location.reload())} variant="outline" className="gap-2 mt-2">
        <RefreshCcw className="w-4 h-4" />
        Retry Connection
      </Button>
    </div>
  );
};

export const EmptyState = ({ message = "No data available" }: { message?: string }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-3 text-center">
      <div className="p-3 bg-muted rounded-full">
        <PackageOpen className="w-8 h-8 text-muted-foreground" />
      </div>
      <p className="text-sm font-medium text-muted-foreground">{message}</p>
    </div>
  );
};

export const SuccessState = ({ message = "Operation successful" }: { message?: string }) => {
  return (
    <div className="flex items-center gap-2 p-4 text-sm font-medium text-success-foreground bg-success rounded-lg border border-success/20">
      <CheckCircle2 className="w-5 h-5" />
      {message}
    </div>
  );
};
