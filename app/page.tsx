import Hero from '@/components/Hero';
import Layers from '@/components/Layers';
import MenuNight from '@/components/MenuNight';
import DrinksOrbit from '@/components/DrinksOrbit';
import HallsAccordion from '@/components/HallsAccordion';
import GuestsCombo from '@/components/GuestsCombo';
import Contacts from '@/components/Contacts';
import Boot from '@/components/Boot';

// Вечер в Ханое посреди Уфы: миска с паром → что в ней → меню на ночном лаке → напитки на кольце →
// залы под фонарями → компания → дорога. Фоны чередуются: лак, бумага, ночь, куркума, ночь, лак, бумага.
export default function Page() {
  return (
    <main id="top">
      <Hero />
      <Layers />
      <MenuNight />
      <DrinksOrbit />
      <HallsAccordion />
      <GuestsCombo />
      <Contacts />
      <Boot />
    </main>
  );
}
