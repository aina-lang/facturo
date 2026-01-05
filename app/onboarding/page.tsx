"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Building2,
  MapPin,
  Mail,
  Image as ImageIcon,
  Loader2,
  ArrowRight,
  ArrowLeft,
  Check,
  Upload,
  X,
} from "lucide-react";
import { updateCompanyInfo } from "@/lib/actions";
import { cn } from "@/lib/utils";

// Steps definition with icons and labels
const steps = [
  {
    id: 1,
    title: "Identité",
    description: "Qui êtes-vous ?",
    icon: Building2,
  },
  {
    id: 2,
    title: "Localisation",
    description: "Où êtes-vous ?",
    icon: MapPin,
  },
  {
    id: 3,
    title: "Marque",
    description: "Votre image",
    icon: ImageIcon,
  },
];

export default function OnboardingPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // State for the stepper and form data
  const [currentStep, setCurrentStep] = useState(1);
  const [isPending, setIsPending] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    companyEmail: "",
    companyAddress: "",
    companyLogo: "",
  });
  const [errors, setErrors] = useState<Record<string, string[]>>({});

  // State for file picker preview & drag status
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // Handle file selection (Drag & Drop or Click)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const processFile = (file: File) => {
    if (file.size > 2 * 1024 * 1024) {
      alert("Le fichier est trop volumineux (Max 2MB)");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setFormData((prev) => ({ ...prev, companyLogo: result }));
      setPreviewUrl(result);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const removeLogo = () => {
    setFormData((prev) => ({ ...prev, companyLogo: "" }));
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  async function handleSubmit() {
    setIsPending(true);
    setErrors({});
    try {
      const data = new FormData();
      data.append("companyName", formData.companyName);
      data.append("companyEmail", formData.companyEmail);
      data.append("companyAddress", formData.companyAddress);

      // We send the base64 string as if it's the logo URL/Content
      if (formData.companyLogo) {
        data.append("companyLogo", formData.companyLogo);
      }

      const result = await updateCompanyInfo(data);

      if (result?.errors) {
        setErrors(result.errors);
        
        // Navigate back to step if error exists there
        const hasIdentityError = "companyName" in result.errors || "companyEmail" in result.errors;
        const hasAddressError = "companyAddress" in result.errors;

        if (hasIdentityError) setCurrentStep(1);
        else if (hasAddressError) setCurrentStep(2);
      } else {
        // Wait a bit for effect
        setTimeout(() => {
          router.push("/dashboard");
        }, 500);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsPending(false);
    }
  }

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <Loader2 className="animate-spin text-purple-600" size={48} />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8 relative overflow-hidden bg-slate-50">
      {/* Background from Login Page */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-100 via-pink-100 to-cyan-100 opacity-60" />
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-r from-purple-300 to-pink-300 rounded-full blur-[100px] opacity-30 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-gradient-to-r from-cyan-300 to-blue-300 rounded-full blur-[100px] opacity-30 animate-pulse delay-1000" />
      </div>

      <div className="w-full max-w-2xl relative z-10">
        {/* Stepper Header */}
        <div className="mb-8 mx-auto max-w-md">
          <div className="flex justify-between items-center relative">
            {/* Connecting Line */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 rounded-full -z-10" />
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full -z-10 transition-all duration-500 ease-in-out"
              style={{ width: `${((currentStep - 1) / 2) * 100}%` }}
            />

            {steps.map((step) => {
              const isActive = currentStep >= step.id;
              const isCurrent = currentStep === step.id;

              return (
                <div key={step.id} className="flex flex-col items-center gap-2">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center border-4 transition-all duration-300 bg-white shadow-sm",
                      isActive
                        ? "border-purple-500 text-purple-600 scale-110 shadow-purple-200"
                        : "border-slate-200 text-slate-400"
                    )}
                  >
                    {isActive && !isCurrent ? (
                      <Check size={20} strokeWidth={3} />
                    ) : (
                      <step.icon size={20} />
                    )}
                  </div>
                  <div className="absolute top-14 w-32 text-center pointer-events-none hidden sm:block">
                    <p
                      className={cn(
                        "text-xs font-bold uppercase tracking-wider transition-colors duration-300",
                        isActive ? "text-purple-700" : "text-slate-400"
                      )}
                    >
                      {step.title}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Card Content */}
        <div className="bg-white/80 backdrop-blur-xl border-2 border-white/50 rounded-3xl shadow-2xl shadow-purple-500/10 overflow-hidden">
          <div className="p-8 sm:p-10">
            {/* Header Text */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-black text-slate-900 mb-2">
                {steps[currentStep - 1].title}
              </h1>
              <p className="text-slate-500 text-lg">
                {steps[currentStep - 1].description}
              </p>
            </div>

            {/* Form Steps */}
            <div className="min-h-[300px] flex flex-col justify-center">
              {/* Step 1: Identity */}
              {currentStep === 1 && (
                <div className="space-y-5 animate-in fade-in slide-in-from-right-8 duration-500">
                  <div className="space-y-2">
                    <Label
                      htmlFor="companyName"
                      className="text-base font-semibold text-slate-700"
                    >
                      Nom de l'entreprise
                    </Label>
                    <div className="relative group">
                      <Building2
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-purple-500 transition-colors"
                        size={20}
                      />
                      <Input
                        id="companyName"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleInputChange}
                        placeholder="ex: Acme Corp"
                        className={cn(
                          "pl-12 h-14 text-lg bg-white border-slate-200 focus:border-purple-400 focus:ring-purple-200 rounded-xl",
                          errors.companyName &&
                            "border-red-500 focus:border-red-500 focus:ring-red-200"
                        )}
                        autoFocus
                      />
                    </div>
                    {errors.companyName && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.companyName[0]}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="companyEmail"
                      className="text-base font-semibold text-slate-700"
                    >
                      Email professionnel
                    </Label>
                    <div className="relative group">
                      <Mail
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-purple-500 transition-colors"
                        size={20}
                      />
                      <Input
                        id="companyEmail"
                        name="companyEmail"
                        type="email"
                        value={formData.companyEmail}
                        onChange={handleInputChange}
                        placeholder="contact@entreprise.com"
                        className={cn(
                          "pl-12 h-14 text-lg bg-white border-slate-200 focus:border-purple-400 focus:ring-purple-200 rounded-xl",
                          errors.companyEmail &&
                            "border-red-500 focus:border-red-500 focus:ring-red-200"
                        )}
                      />
                    </div>
                    {errors.companyEmail && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.companyEmail[0]}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Step 2: Location */}
              {currentStep === 2 && (
                <div className="space-y-5 animate-in fade-in slide-in-from-right-8 duration-500">
                  <div className="space-y-2">
                    <Label
                      htmlFor="companyAddress"
                      className="text-base font-semibold text-slate-700"
                    >
                      Adresse complète
                    </Label>
                    <div className="relative group">
                      <MapPin
                        className="absolute left-4 top-4 text-slate-400 group-focus-within:text-purple-500 transition-colors"
                        size={20}
                      />
                      <textarea
                        id="companyAddress"
                        name="companyAddress"
                        value={formData.companyAddress}
                        onChange={handleInputChange}
                        placeholder="123 rue de la Paix&#10;75000 Paris, France"
                        className={cn(
                          "w-full pl-12 pt-4 p-4 h-32 text-lg bg-white border border-slate-200 focus:border-purple-400 focus:ring-4 focus:ring-purple-200/50 rounded-xl outline-none transition-all resize-none",
                          errors.companyAddress &&
                            "border-red-500 focus:border-red-500 focus:ring-red-200"
                        )}
                        autoFocus
                      />
                    </div>
                    {errors.companyAddress && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.companyAddress[0]}
                      </p>
                    )}
                    <p className="text-sm text-slate-500 text-right">
                      Cette adresse apparaîtra sur vos devis et factures.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 3: Branding */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
                  <div className="space-y-2">
                    <Label className="text-base font-semibold text-slate-700">
                      Logo de l'entreprise (Optionnel)
                    </Label>

                    {!previewUrl ? (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={cn(
                          "border-2 border-dashed rounded-2xl h-64 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 group bg-slate-50/50",
                          isDragging
                            ? "border-purple-500 bg-purple-50 scale-[1.02]"
                            : "border-slate-300 hover:border-purple-400 hover:bg-slate-50"
                        )}
                      >
                        <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <Upload className="text-purple-600" size={32} />
                        </div>
                        <p className="text-lg font-medium text-slate-700 mb-1">
                          Cliquez ou glissez votre logo ici
                        </p>
                        <p className="text-sm text-slate-500">
                          PNG, JPG (Max 2MB)
                        </p>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleFileChange}
                        />
                      </div>
                    ) : (
                      <div className="relative rounded-2xl border-2 border-purple-100 bg-slate-50 p-8 flex flex-col items-center justify-center h-64 overflow-hidden">
                        <img
                          src={previewUrl}
                          alt="Logo Preview"
                          className="max-h-40 max-w-full object-contain mb-4 drop-shadow-md"
                        />
                        <button
                          onClick={removeLogo}
                          className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-red-50 hover:text-red-500 transition-colors"
                          title="Supprimer le logo"
                        >
                          <X size={20} />
                        </button>
                        <p className="text-green-600 font-medium flex items-center gap-2">
                          <Check size={16} /> Image chargée avec succès
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-8 mt-4 border-t border-slate-100">
              {currentStep > 1 ? (
                <Button
                  variant="ghost"
                  onClick={prevStep}
                  className="text-slate-500 hover:text-slate-900 group"
                  disabled={isPending}
                >
                  <ArrowLeft
                    size={20}
                    className="mr-2 group-hover:-translate-x-1 transition-transform"
                  />
                  Retour
                </Button>
              ) : (
                <div /> /* Spacer */
              )}

              {currentStep < 3 ? (
                <Button
                  onClick={nextStep}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-200 px-8 h-12 rounded-xl"
                  disabled={
                    (currentStep === 1 &&
                      (!formData.companyName || !formData.companyEmail)) ||
                    (currentStep === 2 && !formData.companyAddress)
                  }
                >
                  Continuer
                  <ArrowRight size={20} className="ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isPending}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-200 px-8 h-12 rounded-xl min-w-[160px]"
                >
                  {isPending ? (
                    <>
                      <Loader2 size={20} className="animate-spin mr-2" />
                      Création...
                    </>
                  ) : (
                    <>
                      Terminer
                      <Check size={20} className="ml-2" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <p className="text-center text-slate-400 text-sm mt-8">
          Toutes ces informations pourront être modifiées plus tard dans les
          paramètres.
        </p>
      </div>
    </div>
  );
}
