import React, { useState, useEffect } from "react";
import Image from "next/image";
import LoadingSpinner from "../ui/LoadingSpinner";

function ActualForm({
  BusinessEmail,
  setBusinessEmail,
  BusinessEmailError,
  handleContinueWithEmail,
  NextStep,
  FacebookLogo,
  isLoading,
  loadingType,
}) {
  const isFacebookLoading = isLoading && loadingType === "facebook";
  const isEmailLoading = isLoading && loadingType === "email";

  return (
    <div className="w-full max-w-xl mx-auto bg-white/10 backdrop-blur-[15px] text-white flex flex-col gap-4 md:gap-5 rounded-xl shadow-lg p-6 md:p-10 border border-white/30">
      <div className="flex flex-col gap-4 text-center">
        <h2 className="text-2xl md:text-3xl font-medium text-white m-0 px-1 sm:px-0 leading-tight font-[lvr]">
          Thank You for Your Interest!
        </h2>
        <p className="text-white text-lg m-0 font-light font-[lvr]">
          Career Opportunity Application
        </p>
        <p className="text-white/90 text-sm m-0 px-1 sm:px-0 leading-relaxed font-[lvr]">
          We appreciate your interest in joining our team. By continuing with Facebook 
          or email below, you'll begin the application process for this exciting 
          opportunity to help elevate our company's presence and connect with our 
          passionate community worldwide.
        </p>
      </div>

      <button
        onClick={() =>
          !isLoading && NextStep("User clicked continue with Facebook")
        }
        disabled={isLoading}
        className={`bg-white/20 backdrop-blur-[15px] border font-[lvr] border-white/50 w-[95%] md:w-[80%] mx-auto text-white text-sm font-medium py-3 md:py-4 px-4 rounded-lg flex items-center justify-center gap-3 cursor-pointer transition-all duration-200 ease-in-out min-h-[48px] md:min-h-[52px] ${
          isLoading
            ? "opacity-60 cursor-not-allowed"
            : "hover:bg-white/30 hover:border-white hover:shadow-md"
        }`}
      >
        {isFacebookLoading && <LoadingSpinner />}
        {FacebookLogo && !isFacebookLoading && (
          <Image
            src={FacebookLogo}
            alt="Facebook Logo"
            width={20}
            height={20}
            style={{ color: "#1877F2" }}
          />
        )}
        {isFacebookLoading
          ? "Connecting with Facebook..."
          : "Continue with Facebook"}
      </button>

      <div className="relative flex items-center justify-between w-full my-2">
        <div className="flex-1 border-t border-white/30"></div>
        <span className="px-4 text-white text-sm whitespace-nowrap font-[lvr]">
          or
        </span>
        <div className="flex-1 border-t border-white/30"></div>
      </div>

      <div className="flex flex-col gap-1.5 w-full">
        <label
          htmlFor="email-input"
          className="w-[95%] md:w-[80%] mx-auto text-white text-sm font-medium text-left font-[lvr]"
        >
          Email Address
        </label>
        <input
          id="email-input"
          type="email"
          placeholder="Enter your personal email"
          value={BusinessEmail}
          onChange={(e) => setBusinessEmail(e.target.value)}
          disabled={isLoading}
          aria-invalid={!!BusinessEmailError}
          aria-describedby={BusinessEmailError ? "email-error" : undefined}
          className={`w-[95%] md:w-[80%] mx-auto py-3 md:py-4 px-4 rounded-lg font-[lvr] border border-white/50 bg-white/20 backdrop-blur-[15px] text-white text-sm box-border placeholder-white/60 focus:border-white focus:shadow-[0_0_0_2px_rgba(255,255,255,0.2)] focus:outline-none transition-all duration-200 ${
            isLoading
              ? "opacity-60 cursor-not-allowed"
              : "hover:border-white/70"
          }`}
        />
        {BusinessEmailError && (
          <div
            id="email-error"
            className="text-red-500 text-xs mt-1 font-medium"
          >
            {BusinessEmailError}
          </div>
        )}
      </div>

      <button
        onClick={handleContinueWithEmail}
        disabled={isLoading}
        className={`min-w-[15rem] w-[95%] md:w-[80%] font-[lvr] mx-auto px-[0.85rem] py-[13.6px] text-white rounded-full text-[0.875rem] font-normal backdrop-blur-[15px] bg-black/20 border border-white ring-0 ring-white/0 transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer mt-1 md:mt-2 min-h-[48px] md:min-h-[52px] ${
          isLoading ? "opacity-60 cursor-not-allowed" : "hover:ring-1 hover:ring-white/70"
        }`}
      >
        {isEmailLoading && <LoadingSpinner />}
        {isEmailLoading ? "Creating Account..." : "Get Started"}
      </button>

      <div className="text-center mt-2">
        <p className="text-white/80 text-xs leading-relaxed font-[lvr]">
          By continuing, you'll begin the application process for this career 
          opportunity and agree to our privacy policy and terms of service. We'll guide 
          you through each step of the application process.
        </p>
      </div>
    </div>
  );
}

export default ActualForm;
