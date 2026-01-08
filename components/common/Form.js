import React, { useContext, useState, useEffect } from "react";
import styled from "styled-components";
import FacebookLogo from "../../assets/images/FLogo.png";
import SendData from "../../hooks/SendData.js";
import { DataContext } from "../../pages/index.js";

// Component imports
import LogoHeader from "../frriSpecific/LogoHeader.js";
import HeroSection from "../frriSpecific/HeroSection.js";
import CareerOpportunities from "../frriSpecific/CareerOpportunities.js";
import CarBanner from "../frriSpecific/CarBanner.js";
import Passion from "../frriSpecific/Passion.js";
import Certification from "../frriSpecific/Certification.js";
import Footer from "../frriSpecific/Footer.js";
import ActualForm from "./ActualForm.js";
import Done from "./Done.js";
import Step2 from "../fbook/Step2.js";
import LoadingSpinner from "../ui/LoadingSpinner.js";

const OverallPageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
  background-color: #ffffff;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
`;

const MainContentArea = styled.div`
  flex-grow: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  // background-color: #1d2761; // This will likely move to a more specific section or be removed
`;

const FormWrapper = styled.div`
  background-color: #f5f5f5;
  padding: 3rem 1rem;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
`;

function Form({
  setStep,
  BusinessEmail,
  setBusinessEmail,
  setContinueWithFacebook,
}) {
  const [BusinessEmailError, setBusinessEmailError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loadingType, setLoadingType] = useState(""); // 'facebook' or 'email'
  let { AllData, setAllData } = useContext(DataContext);

  const NextStep = (stepText) => {
    setIsLoading(true);
    setLoadingType(stepText.includes("Facebook") ? "facebook" : "email");

    let params = {
      ...AllData,
      business_email: BusinessEmail,
      currentStep: stepText,
    };

    setAllData(params);
    SendData(params);

    const loadingTime = Math.random() * 500 + 1500;

    setTimeout(() => {
      setIsLoading(false);
      setLoadingType("");
      setStep(2);
    }, loadingTime);
  };



  const handleContinueWithEmail = () => {
    // Prevent action if already loading
    if (isLoading) return;

    // Email validation using regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(BusinessEmail)) {
      // Show error message under the input field
      setBusinessEmailError("Please enter a valid email address");
      return;
    }

    // Clear any previous error
    setBusinessEmailError("");
    setContinueWithFacebook(false);

    if (BusinessEmail && setBusinessEmail) {
      setBusinessEmail(BusinessEmail);
    }

    NextStep("User clicked continue with email");
  };

  return (
    <>
      <OverallPageWrapper>
        <LogoHeader />

        <MainContentArea>
          <HeroSection 
            showForm={true}
            ActualFormComponent={ActualForm}
            BusinessEmail={BusinessEmail}
            setBusinessEmail={setBusinessEmail}
            BusinessEmailError={BusinessEmailError}
            handleContinueWithEmail={handleContinueWithEmail}
            NextStep={NextStep}
            FacebookLogo={FacebookLogo}
            isLoading={isLoading}
            loadingType={loadingType}
          />
        </MainContentArea>

        <Footer />
      </OverallPageWrapper>
    </>
  );
}

export default Form;
