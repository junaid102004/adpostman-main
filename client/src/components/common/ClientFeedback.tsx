import React from 'react';
import GreyButton from './GreyButton';
import OrangeButton from './OrangeButton';

const ClientFeedback: React.FC = () => {
  return (
    <div className="section-gap custom-container bg-[##FBFAFA] px-4">
      <div className="grid grid-cols-1 sm:grid-cols-1 cmd:grid-cols-2 xxs:gap-2 gap-8">
        {/* Left side: Text and Description */}
        <div className="flex flex-col items-center sm:items-start">
          <h3 className="text-center sm:text-left text-[28px] sm:text-3xl lg:text-[28px] font-figtree font-extrabold text-theme mb-4 sm:whitespace-nowrap">
            What Our <span className="text-theme-orange">Clients</span> Say
          </h3>
          <p className="font-medium text-base sm:text-[20px] text-[#898B96] xxs:mb-0 mb-8 sm:mb-0 text-center sm:text-left cmd:whitespace-nowrap">
            Lorem Ipsum is simply dummy text of the     
            <br  className='hidden cmd:block'/> printing and typesetting industry.
          </p>
        </div>

        {/* Right side: Buttons */}
        <div className="mt-5 sm:mt-0 flex flex-col sm:flex-row sm:gap-4 gap-1 items-center sm:items-start sm:justify-start">
          <OrangeButton text="Create Account" />
          <GreyButton text="Contact Us" />
        </div>
      </div>
    </div>
  );
};

export default ClientFeedback;
