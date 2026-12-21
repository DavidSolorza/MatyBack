import { calculateStockStatus } from './medication.entity';

describe('calculateStockStatus', () => {
  it('retorna VERDE cuando hay más de 7 días de stock y supera 2x el mínimo', () => {
    const result = calculateStockStatus(30, 5, 2);
    expect(result).toEqual({ daysRemaining: 15, trafficLight: 'VERDE' });
  });

  it('retorna AMARILLO cuando quedan entre 4 y 7 días de stock', () => {
    const result = calculateStockStatus(12, 3, 2);
    expect(result).toEqual({ daysRemaining: 6, trafficLight: 'AMARILLO' });
  });

  it('retorna ROJO cuando quedan 3 días o menos o stock <= mínimo', () => {
    expect(calculateStockStatus(6, 2, 2)).toEqual({
      daysRemaining: 3,
      trafficLight: 'ROJO',
    });
    expect(calculateStockStatus(4, 5, 0)).toEqual({
      daysRemaining: null,
      trafficLight: 'ROJO',
    });
  });
});
