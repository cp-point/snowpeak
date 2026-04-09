'use client';

import { useState } from 'react';

import CafeDiningSection from '@/features/main/section/cafeDiningSection/CafeDiningSection';
import CampfieldSection from '@/features/main/section/campfieldSection/CampfieldSection';
import FestivalSection from '@/features/main/section/festivalSection/FestivalSection';
import ProductSection from '@/features/main/section/productSection/ProductSection';
import ProgramSection from '@/features/main/section/programSection/ProgramSection';
import PromotionsSection from '@/features/main/section/promotionsSection/PromotionsSection';
import ServiceSection from '@/features/main/section/serviceSection/ServiceSection';

import Indicator from '../../features/main/indicator/Indicator';

// import { MainBanner } from './_components/mainBanner';

const Home = () => {
  const [isEmptyBanner, setIsEmptyBanner] = useState(false);

  return (
    <div>
      {/* <MainBanner /> */}
      <Indicator isEmptyBanner={isEmptyBanner} />
      <div>
        <div id="promotions">
          <PromotionsSection
            isEmptyBanner={isEmptyBanner}
            setIsEmptyBanner={setIsEmptyBanner}
          />
        </div>
        <div id="product">
          <ProductSection />
        </div>
        <div id="campfield">
          <CampfieldSection />
        </div>
        <div id="cafe-dining">
          <CafeDiningSection />
        </div>
        <div id="festival">
          <FestivalSection />
        </div>
        <div id="program">
          <ProgramSection />
        </div>
        <div id="service">
          <ServiceSection />
        </div>
      </div>
    </div>
  );
};

export default Home;
