import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { validateEmail, validateAdminKey } from "@/utils/validation";
import { signIn, saveSession, UserRole } from "@/utils/mockAuth";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const SignIn = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "" as UserRole | "",
    adminKey: "",
    rememberMe: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name: string, value: any): string | null => {
    switch (name) {
      case "email":
        return validateEmail(value);
      case "password":
        return !value ? "Password is required" : null;
      case "role":
        return !value ? "Please select a role" : null;
      case "adminKey":
        return formData.role === "admin" ? validateAdminKey(value) : null;
      default:
        return null;
    }
  };

  const handleChange = (name: string, value: any) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }

    // Clear admin key if role changes from admin
    if (name === "role" && value !== "admin") {
      setFormData((prev) => ({ ...prev, adminKey: "" }));
      setErrors((prev) => ({ ...prev, adminKey: "" }));
    }
  };

  const handleBlur = (name: string) => {
    const error = validateField(name, formData[name as keyof typeof formData]);
    if (error) {
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all required fields
    const newErrors: Record<string, string> = {};
    ["email", "password", "role"].forEach((key) => {
      const error = validateField(key, formData[key as keyof typeof formData]);
      if (error) {
        newErrors[key] = error;
      }
    });

    // Validate admin key if role is admin
    if (formData.role === "admin") {
      const adminKeyError = validateAdminKey(formData.adminKey);
      if (adminKeyError) {
        newErrors.adminKey = adminKeyError;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await signIn({
        email: formData.email,
        password: formData.password,
        role: formData.role as UserRole,
        adminKey: formData.role === "admin" ? formData.adminKey : undefined,
      });

      saveSession(result, formData.rememberMe);

      toast({
        title: "Signed in successfully!",
        description: `Welcome back, ${result.fullName}`,
      });

      navigate("/dashboard");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Sign in failed",
        description: error.message || "Invalid credentials",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = () => {
    const baseValid = formData.email && formData.password && formData.role;
    const adminValid = formData.role !== "admin" || formData.adminKey;
    return baseValid && adminValid && Object.keys(errors).every((key) => !errors[key]);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 bg-muted/30">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">Sign In</CardTitle>
          <CardDescription className="text-center">
            Choose your role and enter your credentials
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Role Selection */}
            <div className="space-y-2">
              <Label htmlFor="role">
                Role <span className="text-destructive">*</span>
              </Label>
              <Select
                value={formData.role}
                onValueChange={(value) => handleChange("role", value as UserRole)}
              >
                <SelectTrigger
                  id="role"
                  aria-describedby={errors.role ? "role-error" : undefined}
                  aria-invalid={!!errors.role}
                  className={errors.role ? "border-destructive" : ""}
                >
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="citizen">Citizen</SelectItem>
                  <SelectItem value="politician">Politician</SelectItem>
                  <SelectItem value="moderator">Moderator</SelectItem>
                </SelectContent>
              </Select>
              {errors.role && (
                <p id="role-error" className="text-sm text-destructive" role="alert">
                  {errors.role}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">
                Email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                onBlur={() => handleBlur("email")}
                aria-describedby={errors.email ? "email-error" : undefined}
                aria-invalid={!!errors.email}
                className={errors.email ? "border-destructive" : ""}
              />
              {errors.email && (
                <p id="email-error" className="text-sm text-destructive" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password">
                Password <span className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  onBlur={() => handleBlur("password")}
                  aria-describedby={errors.password ? "password-error" : undefined}
                  aria-invalid={!!errors.password}
                  className={errors.password ? "border-destructive pr-10" : "pr-10"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p id="password-error" className="text-sm text-destructive" role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Admin Key (only shown for admin role) */}
            {formData.role === "admin" && (
              <div className="space-y-2">
                <Label htmlFor="adminKey">
                  Admin Key <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="adminKey"
                  type="text"
                  maxLength={6}
                  placeholder="6-digit admin key"
                  value={formData.adminKey}
                  onChange={(e) => handleChange("adminKey", e.target.value.replace(/\D/g, ""))}
                  onBlur={() => handleBlur("adminKey")}
                  aria-describedby={errors.adminKey ? "adminKey-error adminKey-hint" : "adminKey-hint"}
                  aria-invalid={!!errors.adminKey}
                  className={errors.adminKey ? "border-destructive" : ""}
                />
                {errors.adminKey && (
                  <p id="adminKey-error" className="text-sm text-destructive" role="alert">
                    {errors.adminKey}
                  </p>
                )}
                <p id="adminKey-hint" className="text-xs text-muted-foreground">
                  Demo credentials: admin@fedf.gov / Admin@123 / 123456
                </p>
              </div>
            )}

            {/* Remember Me */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="rememberMe"
                checked={formData.rememberMe}
                onCheckedChange={(checked) => handleChange("rememberMe", checked)}
              />
              <Label
                htmlFor="rememberMe"
                className="text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Remember me
              </Label>
            </div>

            <Button type="submit" className="w-full" disabled={!isFormValid() || isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/signup" className="text-primary hover:underline font-medium">
                Sign up
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignIn;
