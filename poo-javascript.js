// Sistema completo de figuras geométricas extendido

// Patrón Singleton para configuración global
class ConfiguracionSistema {
  static #instancia;
  #configuracion;

  constructor() {
    if (ConfiguracionSistema.#instancia) {
      return ConfiguracionSistema.#instancia;
    }
    this.#configuracion = {
      precision: 2,
      unidadMedida: 'unidades'
    };
    ConfiguracionSistema.#instancia = this;
  }

  static obtenerInstancia() {
    if (!ConfiguracionSistema.#instancia) {
      ConfiguracionSistema.#instancia = new ConfiguracionSistema();
    }
    return ConfiguracionSistema.#instancia;
  }

  setPrecision(valor) {
    this.#configuracion.precision = valor;
  }

  getPrecision() {
    return this.#configuracion.precision;
  }
}

// Clase base abstracta
class FiguraGeometrica {
  constructor(nombre) {
    if (!nombre) {
      throw new Error('El nombre es requerido');
    }
    this.nombre = nombre;
    this.#id = Math.random().toString(36).substr(2, 9);
  }

  #id;

  calcularArea() {
    throw new Error('Método calcularArea debe ser implementado por la subclase');
  }

  calcularPerimetro() {
    throw new Error('Método calcularPerimetro debe ser implementado por la subclase');
  }

  describir() {
    return `${this.nombre} - Área: ${this.calcularArea().toFixed(2)}, Perímetro: ${this.calcularPerimetro().toFixed(2)}`;
  }

  get id() {
    return this.#id;
  }

  dibujar() {
    throw new Error('Método dibujar debe ser implementado por la subclase');
  }

  calcularSimilitud(otraFigura) {
    const areaRatio = Math.min(this.calcularArea(), otraFigura.calcularArea()) / 
                     Math.max(this.calcularArea(), otraFigura.calcularArea());
    const perimetroRatio = Math.min(this.calcularPerimetro(), otraFigura.calcularPerimetro()) / 
                          Math.max(this.calcularPerimetro(), otraFigura.calcularPerimetro());
    
    const similitud = ((areaRatio + perimetroRatio) / 2) * 100;
    return similitud.toFixed(2);
  }

  static crearDesdeJSON(jsonString) {
    const data = JSON.parse(jsonString);
    switch(data.tipo) {
      case 'circulo':
        return new Circulo(data.radio);
      case 'rectangulo':
        return new Rectangulo(data.ancho, data.alto);
      case 'triangulo':
        return new Triangulo(data.base, data.altura);
      case 'pentagono':
        return new Pentagono(data.lado);
      case 'hexagono':
        return new Hexagono(data.lado);
      case 'esfera':
        return new Esfera(data.radio);
      case 'cubo':
        return new Cubo(data.lado);
      default:
        throw new Error('Tipo de figura no reconocido');
    }
  }
}

// Clase Círculo
class Circulo extends FiguraGeometrica {
  constructor(radio) {
    super('Círculo');
    this.#validarParametros(radio);
    this.radio = radio;
  }

  #validarParametros(radio) {
    if (typeof radio !== 'number' || radio <= 0) {
      throw new Error('El radio debe ser un número positivo');
    }
  }

  calcularArea() {
    return Math.PI * this.radio * this.radio;
  }

  calcularPerimetro() {
    return 2 * Math.PI * this.radio;
  }

  calcularDiametro() {
    return this.radio * 2;
  }

  dibujar() {
    const size = Math.round(this.radio * 2);
    let resultado = '\n';
    for (let y = 0; y <= size; y++) {
      let linea = '';
      for (let x = 0; x <= size; x++) {
        const dx = x - this.radio;
        const dy = y - this.radio;
        const distancia = Math.sqrt(dx * dx + dy * dy);
        linea += (Math.abs(distancia - this.radio) < 0.5) ? '* ' : '  ';
      }
      resultado += linea + '\n';
    }
    return resultado;
  }
}

// Clase Rectángulo
class Rectangulo extends FiguraGeometrica {
  constructor(ancho, alto) {
    super('Rectángulo');
    this.#validarParametros(ancho, alto);
    this.ancho = ancho;
    this.altura = alto;
  }

  #validarParametros(ancho, alto) {
    if (typeof ancho !== 'number' || ancho <= 0) {
      throw new Error('El ancho debe ser un número positivo');
    }
    if (typeof alto !== 'number' || alto <= 0) {
      throw new Error('La altura debe ser un número positivo');
    }
  }

  calcularArea() {
    return this.ancho * this.altura;
  }

  calcularPerimetro() {
    return 2 * (this.ancho + this.altura);
  }

  esCuadrado() {
    return this.ancho === this.altura;
  }

  dibujar() {
    const ancho = Math.round(this.ancho);
    const alto = Math.round(this.altura);
    let resultado = '\n';
    for (let y = 0; y < alto; y++) {
      let linea = '';
      for (let x = 0; x < ancho; x++) {
        if (y === 0 || y === alto - 1 || x === 0 || x === ancho - 1) {
          linea += '* ';
        } else {
          linea += '  ';
        }
      }
      resultado += linea + '\n';
    }
    return resultado;
  }
}

// Clase Triángulo
class Triangulo extends FiguraGeometrica {
  constructor(base, altura) {
    super('Triángulo');
    this.#validarParametros(base, altura);
    this.base = base;
    this.altura = altura;
  }

  #validarParametros(base, altura) {
    if (typeof base !== 'number' || base <= 0) {
      throw new Error('La base debe ser un número positivo');
    }
    if (typeof altura !== 'number' || altura <= 0) {
      throw new Error('La altura debe ser un número positivo');
    }
  }

  calcularArea() {
    return (this.base * this.altura) / 2;
  }

  calcularPerimetro() {
    return 3 * this.base;
  }

  calcularHipotenusa() {
    return Math.sqrt(this.base * this.base + this.altura * this.altura);
  }

  dibujar() {
    const altura = Math.round(this.altura);
    let resultado = '\n';
    for (let i = 0; i < altura; i++) {
      const espacios = ' '.repeat(altura - i - 1);
      const asteriscos = '*'.repeat(2 * i + 1);
      resultado += espacios + asteriscos + '\n';
    }
    return resultado;
  }
}

// Clase Pentágono
class Pentagono extends FiguraGeometrica {
  constructor(lado) {
    super('Pentágono');
    this.#validarParametros(lado);
    this.lado = lado;
  }

  #validarParametros(lado) {
    if (typeof lado !== 'number' || lado <= 0) {
      throw new Error('El lado debe ser un número positivo');
    }
  }

  calcularArea() {
    return (this.lado * this.lado * Math.sqrt(25 + 10 * Math.sqrt(5))) / 4;
  }

  calcularPerimetro() {
    return 5 * this.lado;
  }

  calcularApotema() {
    return this.lado * Math.sqrt(25 + 10 * Math.sqrt(5)) / 10;
  }

  dibujar() {
    const size = Math.round(this.lado * 1.5);
    const resultado = `
      ${' '.repeat(size)}*
      ${' '.repeat(size - 1)}*   *
    ${' '.repeat(size - 1)}*       *
   ${' '.repeat(size - 2)}*           *
  ${' '.repeat(size - 3)}*               *
 ${' '.repeat(size - 4)}*                   *
${' '.repeat(size - 5)}*                     *
${' '.repeat(size - 4)}*                   *
${' '.repeat(size - 3)}*                 *
${' '.repeat(size - 2)}*               *
${' '.repeat(size - 1)}* * * * * * * *
`;
    return resultado;
  }
}

// Clase Hexágono
class Hexagono extends FiguraGeometrica {
  constructor(lado) {
    super('Hexágono');
    this.#validarParametros(lado);
    this.lado = lado;
  }

  #validarParametros(lado) {
    if (typeof lado !== 'number' || lado <= 0) {
      throw new Error('El lado debe ser un número positivo');
    }
  }

  calcularArea() {
    return (3 * Math.sqrt(3) * this.lado * this.lado) / 2;
  }

  calcularPerimetro() {
    return 6 * this.lado;
  }

  calcularApotema() {
    return (this.lado * Math.sqrt(3)) / 2;
  }

  dibujar() {
    const size = Math.round(this.lado);
    const resultado = `
    ${' '.repeat(size)}* * * * 
   ${' '.repeat(size - 1)}*         *
  ${' '.repeat(size - 2)}*             *
 ${' '.repeat(size - 3)}*                 *
${' '.repeat(size - 4)}*                    *
${' '.repeat(size - 3)}*                  *
 ${' '.repeat(size - 2)}*               *
  ${' '.repeat(size - 1)}*            *
   ${' '.repeat(size)}*         *
    ${' '.repeat(size + 1)}* * * *
`;
    return resultado;
  }
}

// Clase base para figuras 3D
class Figura3D extends FiguraGeometrica {
  calcularVolumen() {
    throw new Error('Método calcularVolumen debe ser implementado por la subclase');
  }

  calcularAreaSuperficie() {
    throw new Error('Método calcularAreaSuperficie debe ser implementado por la subclase');
  }

  calcularArea() {
    return this.calcularAreaSuperficie();
  }

  calcularPerimetro() {
    return 0;
  }
}

// Clase Esfera
class Esfera extends Figura3D {
  constructor(radio) {
    super('Esfera');
    this.#validarParametros(radio);
    this.radio = radio;
  }

  #validarParametros(radio) {
    if (typeof radio !== 'number' || radio <= 0) {
      throw new Error('El radio debe ser un número positivo');
    }
  }

  calcularVolumen() {
    return (4 / 3) * Math.PI * Math.pow(this.radio, 3);
  }

  calcularAreaSuperficie() {
    return 4 * Math.PI * this.radio * this.radio;
  }

  describir() {
    return `${this.nombre} - Volumen: ${this.calcularVolumen().toFixed(2)}, Área superficie: ${this.calcularAreaSuperficie().toFixed(2)}`;
  }

  dibujar() {
    const size = Math.round(this.radio * 2);
    let resultado = '\n';
    for (let y = 0; y <= size; y++) {
      let linea = '';
      for (let x = 0; x <= size; x++) {
        const dx = x - this.radio;
        const dy = y - this.radio;
        const distancia = Math.sqrt(dx * dx + dy * dy);
        if (Math.abs(distancia - this.radio) < 0.5) {
          linea += '* ';
        } else if (distancia < this.radio) {
          linea += '. ';
        } else {
          linea += '  ';
        }
      }
      resultado += linea + '\n';
    }
    return resultado;
  }
}

// Clase Cubo
class Cubo extends Figura3D {
  constructor(lado) {
    super('Cubo');
    this.#validarParametros(lado);
    this.lado = lado;
  }

  #validarParametros(lado) {
    if (typeof lado !== 'number' || lado <= 0) {
      throw new Error('El lado debe ser un número positivo');
    }
  }

  calcularVolumen() {
    return Math.pow(this.lado, 3);
  }

  calcularAreaSuperficie() {
    return 6 * this.lado * this.lado;
  }

  describir() {
    return `${this.nombre} - Volumen: ${this.calcularVolumen().toFixed(2)}, Área superficie: ${this.calcularAreaSuperficie().toFixed(2)}`;
  }

  dibujar() {
    const size = Math.round(this.lado);
    const offset = Math.round(size / 2);
    let resultado = '\n';
    
    for (let i = 0; i < offset; i++) {
      resultado += ' '.repeat(offset - i) + '+' + '-'.repeat(size) + '+' + '\n';
      if (i < offset - 1) {
        resultado += ' '.repeat(offset - i) + '/' + ' '.repeat(size) + '/|' + '\n';
      } else {
        resultado += ' '.repeat(offset - i) + '/' + ' '.repeat(size) + '/ |' + '\n';
      }
    }
    
    resultado += '+' + '-'.repeat(size) + '+  |' + '\n';
    
    for (let i = 0; i < size - 1; i++) {
      resultado += '|' + ' '.repeat(size) + '|  |' + '\n';
    }
    
    resultado += '|' + ' '.repeat(size) + '| /' + '\n';
    resultado += '+' + '-'.repeat(size) + '+/' + '\n';
    
    return resultado;
  }
}

// Patrón Factory
class FabricaFiguras {
  static crearFigura(tipo, ...parametros) {
    switch(tipo.toLowerCase()) {
      case 'circulo':
        return new Circulo(...parametros);
      case 'rectangulo':
        return new Rectangulo(...parametros);
      case 'triangulo':
        return new Triangulo(...parametros);
      case 'pentagono':
        return new Pentagono(...parametros);
      case 'hexagono':
        return new Hexagono(...parametros);
      case 'esfera':
        return new Esfera(...parametros);
      case 'cubo':
        return new Cubo(...parametros);
      default:
        throw new Error(`Tipo de figura ${tipo} no reconocido`);
    }
  }
}

// Clase para gestionar colección de figuras
class ColeccionFiguras {
  constructor() {
    this.figuras = [];
  }

  agregar(figura) {
    if (figura instanceof FiguraGeometrica) {
      this.figuras.push(figura);
      return true;
    }
    return false;
  }

  listarFiguras() {
    console.log('=== COLECCIÓN DE FIGURAS ===');
    this.figuras.forEach((figura, index) => {
      console.log(`${index + 1}. ${figura.describir()}`);
    });
  }

  calcularAreaTotal() {
    return this.figuras.reduce((total, figura) => total + figura.calcularArea(), 0);
  }

  calcularPerimetroTotal() {
    return this.figuras.reduce((total, figura) => total + figura.calcularPerimetro(), 0);
  }

  filtrarPorTipo(tipo) {
    return this.figuras.filter(figura => figura.nombre === tipo);
  }

  static compararAreas(figura1, figura2) {
    const area1 = figura1.calcularArea();
    const area2 = figura2.calcularArea();

    if (area1 > area2) {
      return `${figura1.nombre} es más grande que ${figura2.nombre}`;
    } else if (area1 < area2) {
      return `${figura2.nombre} es más grande que ${figura1.nombre}`;
    } else {
      return `Ambas figuras tienen la misma área`;
    }
  }
}

// Demostración completa del sistema
console.log('🚀 SISTEMA EXTENDIDO DE FIGURAS GEOMÉTRICAS CON POO\n');

// Patrón Singleton
const config = ConfiguracionSistema.obtenerInstancia();
console.log('✅ Configuración Singleton inicializada\n');

// Crear figuras originales
const circulo = new Circulo(5);
const rectangulo = new Rectangulo(10, 8);
const cuadrado = new Rectangulo(6, 6);
const triangulo = new Triangulo(8, 6);

// Crear figuras nuevas
const pentagono = new Pentagono(5);
const hexagono = new Hexagono(4);

// Crear figuras 3D
const esfera = new Esfera(3);
const cubo = new Cubo(4);

// Patrón Factory
console.log('🏭 PATRÓN FACTORY:');
const circuloFactory = FabricaFiguras.crearFigura('circulo', 3);
console.log(`Círculo creado con Factory: ${circuloFactory.describir()}\n`);

// Crear colección
const coleccion = new ColeccionFiguras();

// Agregar figuras
coleccion.agregar(circulo);
coleccion.agregar(rectangulo);
coleccion.agregar(cuadrado);
coleccion.agregar(triangulo);
coleccion.agregar(pentagono);
coleccion.agregar(hexagono);
coleccion.agregar(esfera);
coleccion.agregar(cubo);

// Listar todas las figuras
coleccion.listarFiguras();

// Calcular totales
console.log(`\n📊 Área total: ${coleccion.calcularAreaTotal().toFixed(2)}`);
console.log(`📏 Perímetro total: ${coleccion.calcularPerimetroTotal().toFixed(2)}`);

// Comparar similitud
console.log(`\n🔍 COMPARACIÓN DE SIMILITUD:`);
console.log(`Similitud entre círculo y esfera: ${circulo.calcularSimilitud(esfera)}%`);
console.log(`Similitud entre pentágono y hexágono: ${pentagono.calcularSimilitud(hexagono)}%`);
console.log(`Similitud entre cuadrado y cubo: ${cuadrado.calcularSimilitud(cubo)}%`);

// Volumen de figuras 3D
console.log(`\n📦 VOLÚMENES 3D:`);
console.log(`Volumen de la esfera: ${esfera.calcularVolumen().toFixed(2)}`);
console.log(`Volumen del cubo: ${cubo.calcularVolumen().toFixed(2)}`);

// Dibujos ASCII
console.log('\n🎨 DIBUJOS ASCII:');
console.log('\n--- CÍRCULO ---');
console.log(circulo.dibujar());

console.log('\n--- RECTÁNGULO ---');
console.log(rectangulo.dibujar());

console.log('\n--- TRIÁNGULO ---');
console.log(triangulo.dibujar());

console.log('\n--- PENTÁGONO ---');
console.log(pentagono.dibujar());

console.log('\n--- HEXÁGONO ---');
console.log(hexagono.dibujar());

console.log('\n--- ESFERA ---');
console.log(esfera.dibujar());

console.log('\n--- CUBO ---');
console.log(cubo.dibujar());

// Validación de parámetros
console.log('\n🛡️ VALIDACIÓN DE PARÁMETROS:');
try {
  const figuraInvalida = new Circulo(-5);
} catch (error) {
  console.log(`❌ Error capturado: ${error.message}`);
}

try {
  const figuraInvalida2 = new Rectangulo('abc', 5);
} catch (error) {
  console.log(`❌ Error capturado: ${error.message}`);
}

// Serialización
const pentagonoJSON = JSON.stringify({
  tipo: 'pentagono',
  lado: 6
});

const pentagonoDesdeJSON = FiguraGeometrica.crearDesdeJSON(pentagonoJSON);
console.log(`\n📦 Pentágono creado desde JSON: ${pentagonoDesdeJSON.describir()}`);

// Métodos específicos
console.log(`\n🔍 FUNCIONES ESPECÍFICAS:`);
console.log(`Diámetro del círculo: ${circulo.calcularDiametro()}`);
console.log(`¿El cuadrado es cuadrado?: ${cuadrado.esCuadrado()}`);
console.log(`Hipotenusa del triángulo: ${triangulo.calcularHipotenusa().toFixed(2)}`);
console.log(`Apotema del pentágono: ${pentagono.calcularApotema().toFixed(2)}`);
console.log(`Apotema del hexágono: ${hexagono.calcularApotema().toFixed(2)}`);

console.log('\n✅ Sistema POO extendido implementado exitosamente!');
console.log('✨ Incluye: Pentágono, Hexágono, Esfera, Cubo, Patrón Factory, Patrón Singleton, Validaciones, Dibujos ASCII y Comparación de Similitud');