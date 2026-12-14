import Hero from '@/components/Hero';
import Layers from '@/components/Layers';
import MenuNight from '@/components/MenuNight';
import DrinksOrbit from '@/components/DrinksOrbit';
import HallsAccordion from '@/components/HallsAccordion';
import GuestsCombo from '@/components/GuestsCombo';
import Lunch from '@/components/Lunch';
import Banquet from '@/components/Banquet';
import Contacts from '@/components/Contacts';
import Boot from '@/components/Boot';

// Вечер в Ханое посреди Уфы: миска с паром → что в ней → меню на ночном лаке → напитки на кольце →
// дальше компания растёт: ланч на одного → комбо на 2–12 → залы под фонарями → банкет → дорога.
// Фоны: лак, бумага, ночь, куркума, чёрный лист ланча, лак, ночь, графит банкетной книги, бумага.
// Ланч и банкет — в стилистике печатных меню кафе (листовка и банкетная книга).
export default function Page() {
  return (
    <main id="top">
      <Hero />
      <Layers />
      <MenuNight />
      <DrinksOrbit />
      <Lunch />
      <GuestsCombo />
      <HallsAccordion />
      <Banquet />
      <Contacts />
      <Boot />
    </main>
  );
}
