"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, ArrowLeft, CheckCircle, Clock, AlertCircle, Upload, User, FileText, Camera } from "lucide-react"
import { useState } from "react"

export default function KYCPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  const steps = [
    {
      id: 0,
      title: "Personal Information",
      description: "Provide your basic details",
      icon: <User className="h-6 w-6" />,
      fields: ["Full Name", "Email", "Phone Number", "Date of Birth"],
      time: "3-5 minutes",
    },
    {
      id: 1,
      title: "Government ID Verification",
      description: "Upload valid government-issued ID",
      icon: <FileText className="h-6 w-6" />,
      fields: ["ID Type (Passport, Driver License, National ID)", "ID Number", "Issue Date", "Expiry Date"],
      time: "2-3 minutes",
    },
    {
      id: 2,
      title: "Proof of Address",
      description: "Verify your residential address",
      icon: <Upload className="h-6 w-6" />,
      fields: ["Address", "Upload utility bill or bank statement", "Recent document (within 3 months)"],
      time: "2-3 minutes",
    },
    {
      id: 3,
      title: "Selfie Verification",
      description: "Confirm identity with photo",
      icon: <Camera className="h-6 w-6" />,
      fields: ["Take selfie with ID", "Hold ID next to face", "Clear lighting required"],
      time: "1-2 minutes",
    },
  ]

  const handleStepComplete = (stepId: number) => {
    if (!completedSteps.includes(stepId)) {
      setCompletedSteps([...completedSteps, stepId])
    }
    if (stepId < steps.length - 1) {
      setCurrentStep(stepId + 1)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-morphism border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 payveri-gradient rounded-lg flex items-center justify-center shadow-lg">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold payveri-text-gradient">PayVeri KYC</span>
            </div>

            <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
              <Link href="/dashboard">Skip for Now</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-24 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Progress Indicator */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">Verify Your Identity</h1>
                <p className="text-muted-foreground text-lg">
                  Complete KYC verification to unlock full access to PayVeri. It takes ~10-15 minutes.
                </p>
              </div>
            </div>

            {/* Step Progress */}
            <div className="flex items-center space-x-2 mb-8">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center flex-1">
                  <button
                    onClick={() => setCurrentStep(index)}
                    className={`flex-1 h-2 rounded-full transition-all ${
                      completedSteps.includes(index)
                        ? "bg-emerald-500"
                        : index === currentStep
                        ? "bg-primary"
                        : "bg-border"
                    }`}
                  ></button>
                  {index < steps.length - 1 && (
                    <div className="w-0.5 h-2 bg-border mx-1"></div>
                  )}
                </div>
              ))}
            </div>

            <p className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {steps.length}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Steps Sidebar */}
            <div className="lg:col-span-1">
              <div className="space-y-3 sticky top-24">
                {steps.map((step) => (
                  <button
                    key={step.id}
                    onClick={() => setCurrentStep(step.id)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      step.id === currentStep
                        ? "border-primary bg-primary/5"
                        : completedSteps.includes(step.id)
                        ? "border-emerald-500/30 bg-emerald-500/5"
                        : "border-border hover:border-border/50"
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div
                        className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                          completedSteps.includes(step.id)
                            ? "bg-emerald-500 text-white"
                            : step.id === currentStep
                            ? "bg-primary text-primary-foreground"
                            : "bg-border text-muted-foreground"
                        }`}
                      >
                        {completedSteps.includes(step.id) ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : (
                          <span className="text-xs font-bold">{step.id + 1}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm text-foreground">{step.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
                        <p className="text-xs text-muted-foreground/70 mt-2 flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {step.time}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Current Step Content */}
            <div className="lg:col-span-2">
              {steps.map((step) =>
                step.id === currentStep ? (
                  <div key={step.id} className="space-y-6">
                    {/* Step Card */}
                    <Card className="premium-card border-2">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-4">
                            <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                              {step.icon}
                            </div>
                            <div>
                              <CardTitle className="text-3xl">{step.title}</CardTitle>
                              <CardDescription className="text-base mt-2">
                                {step.description}
                              </CardDescription>
                            </div>
                          </div>
                          {completedSteps.includes(step.id) && (
                            <div className="flex items-center space-x-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
                              <CheckCircle className="h-5 w-5 text-emerald-500" />
                              <span className="text-sm font-medium text-emerald-700">Completed</span>
                            </div>
                          )}
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-6">
                        {/* Form Fields */}
                        <div className="space-y-4">
                          {step.fields.map((field, index) => (
                            <div key={index}>
                              <label className="block text-sm font-medium text-foreground mb-2">
                                {field}
                                {index === 0 && <span className="text-red-500 ml-1">*</span>}
                              </label>
                              <input
                                type="text"
                                placeholder={`Enter ${field.toLowerCase()}`}
                                className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                              />
                            </div>
                          ))}
                        </div>

                        {/* Info Box */}
                        <div className="p-4 bg-blue-50/50 border border-blue-200/50 rounded-lg flex items-start space-x-3">
                          <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                          <div className="text-sm text-blue-900">
                            <p className="font-medium mb-1">Why we need this information</p>
                            <p className="text-blue-800/80">
                              We use KYC verification to prevent fraud, meet regulatory requirements, and ensure a secure environment for all users on PayVeri.
                            </p>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center justify-between pt-4 border-t border-border">
                          <Button
                            variant="outline"
                            disabled={step.id === 0}
                            onClick={() => setCurrentStep(Math.max(0, step.id - 1))}
                            className="hover-lift"
                          >
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Previous
                          </Button>

                          <Button
                            size="lg"
                            className="btn-primary hover-lift"
                            onClick={() => handleStepComplete(step.id)}
                          >
                            {step.id === steps.length - 1 ? (
                              <>
                                Complete Verification <CheckCircle className="h-4 w-4 ml-2" />
                              </>
                            ) : (
                              <>
                                Next Step <ArrowRight className="h-4 w-4 ml-2" />
                              </>
                            )}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Security Promise */}
                    <Card className="premium-card bg-emerald-50/30 border-emerald-200/30">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 text-white">
                            <CheckCircle className="h-6 w-6" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-2">Your Data is Safe</h4>
                            <p className="text-sm text-muted-foreground">
                              All information is encrypted end-to-end. We never sell your data. Your identity is verified once and stored securely.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ) : null
              )}

              {/* Already Verified Card */}
              {completedSteps.length === steps.length && (
                <div className="space-y-6">
                  <Card className="premium-card border-2 border-emerald-500/50 bg-emerald-50/30">
                    <CardContent className="p-8 text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-xl">
                        <CheckCircle className="h-10 w-10" />
                      </div>
                      <h2 className="text-3xl font-bold text-foreground mb-4">Verification Complete!</h2>
                      <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                        Your identity has been verified. You now have access to all PayVeri features and can transact with verified merchants with complete confidence.
                      </p>

                      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button asChild size="lg" className="btn-primary hover-lift">
                          <Link href="/dashboard" className="flex items-center">
                            Go to Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                          </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="hover-lift">
                          <Link href="/merchants">Explore Merchants</Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Next Steps */}
                  <Card className="premium-card">
                    <CardHeader>
                      <CardTitle>What's Next?</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        {
                          title: "Browse Verified Merchants",
                          description: "Explore trusted merchants verified on PayVeri and see their business details",
                          icon: "🏪",
                        },
                        {
                          title: "Make Your First Transaction",
                          description: "Start making payments with complete confidence in a secure environment",
                          icon: "💳",
                        },
                        {
                          title: "Set Up Payment Methods",
                          description: "Link your bank account, digital wallets, or crypto for flexible payments",
                          icon: "🔗",
                        },
                      ].map((item, index) => (
                        <div key={index} className="flex items-start space-x-4 pb-4 border-b border-border last:pb-0 last:border-b-0">
                          <div className="text-3xl">{item.icon}</div>
                          <div>
                            <p className="font-semibold text-foreground">{item.title}</p>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
