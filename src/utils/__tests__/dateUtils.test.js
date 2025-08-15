import { describe, it, expect } from 'vitest'

// Funções utilitárias de data para teste
const hasActivityOnDate = (date, items) => {
  return items.some(item => {
    const itemStart = new Date(item.start);
    const itemEnd = new Date(item.end);
    const checkDate = new Date(date);
    return checkDate >= itemStart && checkDate <= itemEnd;
  });
};

const generateDateColumns = (minDate, maxDate) => {
  const columns = [];
  const currentDate = new Date(minDate);

  while (currentDate <= maxDate) {
    columns.push(new Date(currentDate));
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return columns;
};

describe('Date Utilities', () => {
  describe('hasActivityOnDate', () => {
    it('should return true when date is within item range', () => {
      const items = [
        { start: '2025-01-01', end: '2025-01-10' }
      ];
      const testDate = '2025-01-05';

      expect(hasActivityOnDate(testDate, items)).toBe(true);
    });

    it('should return false when date is outside item range', () => {
      const items = [
        { start: '2025-01-01', end: '2025-01-10' }
      ];
      const testDate = '2025-01-15';

      expect(hasActivityOnDate(testDate, items)).toBe(false);
    });

    it('should return true for start date', () => {
      const items = [
        { start: '2025-01-01', end: '2025-01-10' }
      ];
      const testDate = '2025-01-01';

      expect(hasActivityOnDate(testDate, items)).toBe(true);
    });

    it('should return true for end date', () => {
      const items = [
        { start: '2025-01-01', end: '2025-01-10' }
      ];
      const testDate = '2025-01-10';

      expect(hasActivityOnDate(testDate, items)).toBe(true);
    });

    it('should handle multiple items', () => {
      const items = [
        { start: '2025-01-01', end: '2025-01-10' },
        { start: '2025-01-15', end: '2025-01-25' }
      ];

      expect(hasActivityOnDate('2025-01-05', items)).toBe(true);
      expect(hasActivityOnDate('2025-01-20', items)).toBe(true);
      expect(hasActivityOnDate('2025-01-12', items)).toBe(false);
    });
  });

  describe('generateDateColumns', () => {
    it('should generate columns for date range', () => {
      const minDate = new Date('2025-01-01');
      const maxDate = new Date('2025-01-03');

      const result = generateDateColumns(minDate, maxDate);

      expect(result).toHaveLength(3);
      expect(result[0].toISOString().split('T')[0]).toBe('2025-01-01');
      expect(result[1].toISOString().split('T')[0]).toBe('2025-01-02');
      expect(result[2].toISOString().split('T')[0]).toBe('2025-01-03');
    });

    it('should handle single day', () => {
      const minDate = new Date('2025-01-01');
      const maxDate = new Date('2025-01-01');

      const result = generateDateColumns(minDate, maxDate);

      expect(result).toHaveLength(1);
      expect(result[0].toISOString().split('T')[0]).toBe('2025-01-01');
    });

    it('should handle leap year dates', () => {
      const minDate = new Date('2024-02-28');
      const maxDate = new Date('2024-03-01');

      const result = generateDateColumns(minDate, maxDate);

      expect(result).toHaveLength(3);
      expect(result[0].toISOString().split('T')[0]).toBe('2024-02-28');
      expect(result[1].toISOString().split('T')[0]).toBe('2024-02-29');
      expect(result[2].toISOString().split('T')[0]).toBe('2024-03-01');
    });
  });
});
