import Hero from '@/components/Hero';
import ExplodedBowl from '@/components/ExplodedBowl';
import WeightScale from '@/components/WeightScale';
import MenuTabs from '@/components/MenuTabs';
import Sauces from '@/components/Sauces';
import DrinksRail from '@/components/DrinksRail';
import HallsAccordion from '@/components/HallsAccordion';
import GuestsCombo from '@/components/GuestsCombo';
import Contacts from '@/components/Contacts';
import Boot from '@/components/Boot';

// Одна миска фо, которую едят сверху вниз: пар, что внутри, вес, соусы, напиток, зал, компания, дорога.
export default function Page() {
  return (
    <main id="top">
      <Hero />
      <ExplodedBowl />
      <WeightScale />
      <MenuTabs />
      <Sauces />
      <DrinksRail />
      <HallsAccordion />
      <GuestsCombo />
      <Contacts />
      <Boot />
    </main>
  );
}
