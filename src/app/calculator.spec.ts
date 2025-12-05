import { Calculator } from './calculator';

let calculator : any;

beforeEach(() => {
  // se ejecuta antes de cada prueba
  calculator = new Calculator();
});

describe('Calculator', () => {
  describe('Test for multiply', () => {
    it('should return twelve', () => {
      // Arrange
      let number1 = 4;
      let number2 = 3;
      let expedeted = 12;

      // Act
      let result = calculator.multiply(number1, number2);

      // Assert
      // con matchers de Jasmine
      expect(result).toBe(expedeted);
    });
  });

  describe('Test for divide', () => {
    it('divide for a number', () => {
      // Act & Assert
      expect(calculator.divide(6, 2)).toBe(3);
      expect(calculator.divide(15, 2)).toBe(7.5);
    });

    it('divide for zero should return null', () => {    
      // Act & Assert
      expect(calculator.divide(15, 0)).toBeNull();
      expect(calculator.divide(235323, 0)).toBeNull(); 
      expect(calculator.divide(-534.534, 0)).toBeNull(); 
    });
  });

  describe('Test Matchers', () => {
    it('test of matchers', () => {
      let name = 'Frederick';
      let name2;

      // Matches si una varaible está definida o no
      expect(name).toBeDefined();     // Si fué definida
      expect(name2).toBeUndefined();  // Si no fué definida

      // lógica condicional
      expect(1 + 1 === 2).toBeTruthy();
      expect(1 + 1 === 3).toBeFalsy();

      expect(4).toBeLessThan(19);
      expect(50).toBeGreaterThan(25);

      expect('Evalua cadenas de texto').toMatch(/aden/);
      //expect('Evalua cadenas de texto').toMatch(/adn/);  // Falla

      expect(['chair', 'table', 'desk']).toContain('desk');
      //expect(['chair', 'table', 'desk']).toContain('widow');  // Falla
    });
  });
});


