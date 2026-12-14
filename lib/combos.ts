// Комбо — из меню на Яндекс Картах (категория «Комбо», вес и состав как в карточке).
export type Combo = { name: string; grams: number; price: number; items: string };

export const combos: Combo[] = [
  { name: 'Комбо №4', grams: 1000, price: 2199, items: 'жареные роллы со свининой и грибами (4 шт.), тофу (6 шт.), паровая булочка с курицей, бабл ти 500 мл, рис с курицей в кисло-сладком соусе' },
  { name: 'Комбо №2', grams: 1180, price: 1999, items: 'бун хай сан (острый суп с морепродуктами и лапшой), бабл ти 500 мл, свежие роллы с креветкой' },
  { name: 'Комбо №6', grams: 1299, price: 2199, items: 'фо-бо 700 г, паровая булочка с курицей, жареные роллы с креветкой и грибами (4 шт.), черничный чай 500 мл, корн-дог' },
  { name: 'Комбо №1', grams: 1470, price: 2199, items: 'свежие роллы с креветкой (4 шт.), корн-дог, бабл ти 500 мл, паровая булочка с курицей, фо-бо 700 г' },
  { name: 'Комбо №5', grams: 1490, price: 2499, items: 'том ям с морепродуктами 550 г, жареные роллы с креветкой и грибами (4 шт.), паровая булочка с курицей, тушёная курица с картофелем фри 400 г, чай с лимоном 400 мл' },
  { name: 'Комбо №7', grams: 2000, price: 3199, items: 'том ям, большой фо-бо, бун чон ханой, жареный рис с морепродуктами, мохито с дыней' },
  { name: 'Комбо №3', grams: 3000, price: 4190, items: 'лапша с говядиной 400 г, тушёная говядина с картофелем фри 400 г, жареные креветки (5 шт.), жареные роллы со свининой и грибами (4 шт.), паровая булочка с курицей, рис с курицей в кисло-сладком соусе 500 г, фо-бо 700 г, чай с лимоном 400 мл' },
  { name: 'Комбо №8', grams: 4000, price: 5199, items: 'два супа (том ям и фо-бо), холодная закуска гой куон том, бабл ти с тапиокой' },
];

export const GRAMS_PER_GUEST = 500;

export type Pick = { combos: Combo[]; grams: number; price: number };

// Подбор: гости × 500 г, ближайшее по весу. Если гостей больше, чем тянет самое большое комбо (8+),
// честно складываем два-три комбо, а не делаем вид, что одно накормит двенадцать человек.
export function pickCombo(guests: number): Pick {
  const target = guests * GRAMS_PER_GUEST;
  const sets: Combo[][] = [];
  if (target <= 4150) combos.forEach((c) => sets.push([c]));
  else combos.forEach((a, i) => combos.slice(i).forEach((b) => sets.push([a, b].sort((x, y) => y.grams - x.grams))));
  let best: Pick | null = null;
  for (const set of sets) {
    const p = { combos: set, grams: set.reduce((s, c) => s + c.grams, 0), price: set.reduce((s, c) => s + c.price, 0) };
    if (!best) { best = p; continue; }
    const d = Math.abs(p.grams - target), bd = Math.abs(best.grams - target);
    // ближе по весу; при равенстве тяжелее (никто не уйдёт голодным), потом дешевле
    if (d < bd || (d === bd && (p.grams > best.grams || (p.grams === best.grams && p.price < best.price)))) best = p;
  }
  return best!;
}

export const perGuest = (price: number, guests: number) => Math.round(price / guests / 10) * 10;
export const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
