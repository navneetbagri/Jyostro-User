import Assets from '../Utils/Assets';

export const POOJA_KIT_ITEMS = [
  { id: 'k1', name: 'Cotton Wicks', image: Assets.homeCard, price: 10, unit: 'unit', defaultQty: 2 },
  { id: 'k2', name: 'Clay Diya', image: Assets.homeCard, price: 5, unit: 'unit', defaultQty: 4 },
  { id: 'k3', name: 'Incense Sticks', image: Assets.homeCard, price: 30, unit: 'pack', defaultQty: 1 },
  { id: 'k4', name: 'Kumkum', image: Assets.homeCard, price: 15, unit: 'unit', defaultQty: 0 },
  { id: 'k5', name: 'Sandalwood', image: Assets.homeCard, price: 80, unit: 'unit', defaultQty: 0 },
  { id: 'k6', name: 'Camphor', image: Assets.homeCard, price: 25, unit: 'pack', defaultQty: 0 },
  { id: 'k7', name: 'Coconut', image: Assets.homeCard, price: 40, unit: 'unit', defaultQty: 0 },
  { id: 'k8', name: 'Agarbatti', image: Assets.homeCard, price: 20, unit: 'pack', defaultQty: 0 },
  { id: 'k9', name: 'Ghee', image: Assets.homeCard, price: 60, unit: 'unit', defaultQty: 0 },
  { id: 'k10', name: 'Flower Mala', image: Assets.homeCard, price: 50, unit: 'unit', defaultQty: 0 },
  { id: 'k11', name: 'Chandan', image: Assets.homeCard, price: 35, unit: 'unit', defaultQty: 0 },
  { id: 'k12', name: 'Supari', image: Assets.homeCard, price: 10, unit: 'unit', defaultQty: 0 },
];

export const KIT_COST = 450;

export const buildDefaultCart = () =>
  POOJA_KIT_ITEMS.reduce((map, item) => {
    if (item.defaultQty > 0) {
      map[item.id] = item.defaultQty;
    }
    return map;
  }, {});
