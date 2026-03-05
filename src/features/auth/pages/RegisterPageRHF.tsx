import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/shared/components/ui/card";
import { Link } from "react-router-dom";
import RegisterForm from "../components/RegisterForm";

const RegisterPageRHF = () => {
  return (
    <div className="flex w-full items-center justify-center py-12 bg-background">
      <Card className="w-full max-w-md border border-border shadow-sm bg-card">
        <CardHeader className="space-y-1 text-center pb-8">
          <CardTitle className="text-2xl font-bold tracking-tight text-foreground">Create Account</CardTitle>
          <CardDescription className="text-base text-muted-foreground">
            Enter your details to join the community
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <RegisterForm />
        </CardContent>
        <CardFooter className="flex flex-col space-y-2 border-t border-border pt-6">
          <div className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-bold text-primary hover:underline">
              Login now
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default RegisterPageRHF;
