import { useState, useEffect, useRef } from "react";

interface StepsProps {
  currentStep: number;
  stepsType?: number;
}

const Steps: React.FC<StepsProps> = ({ stepsType = 1, currentStep }: StepsProps) => {
  const [steps, setSteps] = useState([
    "Ad Category",
    "Ad Location",
    "Ad Details",
    "Ad Media",
    "Contact Details",
    "Ad Preview",
    "Ad Promotion",
    "Summary",
  ]);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    if (stepsType === 1) {
      setSteps([
        "Ad Category",
        "Ad Location",
        "Ad Details",
        "Ad Media",
        "Contact Details",
        "Ad Preview",
        "Ad Promotion",
        "Summary",
      ]);
    } else if (stepsType === 2) {
      setSteps([
        "Business Category",
        "Business Location",
        "Business Details",
        "Business Media",
        "Contact Details",
        "Business Preview",
        "Business Promotion",
        "Summary",
      ]);
    }
  }, [stepsType]);

  // Scroll active step into view
  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const activeStep = container.querySelector(`[data-step="${currentStep}"]`);
      
      if (activeStep) {
        const containerWidth = container.offsetWidth;
        const stepLeft = (activeStep as HTMLElement).offsetLeft;
        const stepWidth = (activeStep as HTMLElement).offsetWidth;
        
        const scrollPosition = stepLeft - (containerWidth / 2) + (stepWidth / 2);
        
        container.scrollTo({
          left: scrollPosition,
          behavior: 'smooth'
        });
      }
    }
  }, [currentStep]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollContainerRef.current?.offsetLeft || 0));
    setScrollLeft(scrollContainerRef.current?.scrollLeft || 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    if (scrollContainerRef.current) {
      const x = e.pageX - (scrollContainerRef.current.offsetLeft || 0);
      const walk = (x - startX) * 2;
      scrollContainerRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX - (scrollContainerRef.current?.offsetLeft || 0));
    setScrollLeft(scrollContainerRef.current?.scrollLeft || 0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    if (scrollContainerRef.current) {
      const x = e.touches[0].pageX - (scrollContainerRef.current.offsetLeft || 0);
      const walk = (x - startX) * 2;
      scrollContainerRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  return (
    <div 
      ref={scrollContainerRef}
      className="w-full lg:flex lg:justify-center relative"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseUp}
      style={{
        cursor: isDragging ? 'grabbing' : 'grab',
        overflowX: 'auto',
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none'
      }}
    >
      <div className="flex items-center pl-7 py-8 min-w-[900px] lg:min-w-0">
        {steps.map((step, index) => (
          <div
            key={index}
            data-step={index + 1}
            className={`flex items-center ${
              steps.length !== index + 1 ? "w-[200px]" : "w-[100px]"
            } relative`}
          >
            {/* Step Circle and Label */}
            <div className="flex flex-col items-center mb-1.5">
              <div
                className={`flex items-center justify-center w-[40px] h-[40px] rounded-full border transition-colors duration-300 ${
                  currentStep === index + 1 || currentStep > index + 1
                    ? "border-theme-orange text-theme-orange"
                    : "border-gray-300 text-gray-400"
                }`}
              >
                {index + 1}
              </div>
            </div>
            <span
              className={`absolute text-center bottom-0 left-0 translate-x-[-30%] translate-y-[100%] transition-colors duration-300 ${
                currentStep === index + 1 || currentStep > index + 1
                  ? "text-theme-orange"
                  : "text-gray-400"
              } text-[13px] font-figtree whitespace-nowrap`}
              style={{ width: "100px" }}
            >
              {step}
            </span>

            {/* Connecting Line */}
            {index !== steps.length - 1 && (
              <div
                className={`flex-grow h-[1px] transition-colors duration-300 ${
                  currentStep > index + 1
                    ? "bg-theme-orange"
                    : "border-dashed border-t border-gray-300"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Steps;