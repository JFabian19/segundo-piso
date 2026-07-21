export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

export const DEFAULT_MENU_DATA: Category[] = [
  {
    id: "hamburguesas",
    nombre: "Hamburguesas",
    items: [
      {
        nombre: "Clásica de carne",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, papa al hilo y cremas.",
        precio: "S/. 13.00",
        imagen: ""
      },
      {
        nombre: "Clásica de pollo",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, papa al hilo y cremas.",
        precio: "S/. 13.00",
        imagen: ""
      },
      {
        nombre: "Clásica de chancho",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, papa al hilo y cremas.",
        precio: "S/. 13.00",
        imagen: ""
      },
      {
        nombre: "Chuleta ahumada",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, papa al hilo y cremas.",
        precio: "S/. 17.00",
        imagen: ""
      },
      {
        nombre: "Royal de carne",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, huevo, chorizo, tocino, queso cheddar, papas al hilo y cremas.",
        precio: "S/. 18.00",
        imagen: ""
      },
      {
        nombre: "Royal de pollo",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, huevo, chorizo, tocino, queso cheddar, papas al hilo y cremas.",
        precio: "S/. 18.00",
        imagen: ""
      },
      {
        nombre: "Royal de chancho",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, huevo, chorizo, tocino, queso cheddar, papas al hilo y cremas.",
        precio: "S/. 18.00",
        imagen: ""
      },
      {
        nombre: "Mixta de doble carne",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, huevo, chorizo, tocino, queso cheddar, papas al hilo y cremas.",
        precio: "S/. 23.00",
        imagen: ""
      },
      {
        nombre: "Mixta de carne y chancho",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, huevo, chorizo, tocino, queso cheddar, papas al hilo y cremas.",
        precio: "S/. 23.00",
        imagen: ""
      },
      {
        nombre: "Mixta de carne y pollo",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, huevo, chorizo, tocino, queso cheddar, papas al hilo y cremas.",
        precio: "S/. 23.00",
        imagen: ""
      },
      {
        nombre: "Trifásica",
        descripcion: "Carne, pollo y chancho; lechuga, tomate, cebolla, jamón, queso, huevo, chorizo, tocino, queso cheddar, papas al hilo y cremas.",
        precio: "S/. 30.00",
        imagen: ""
      },
      {
        nombre: "4x4",
        descripcion: "Carne, pollo, chancho y chuleta ahumada; lechuga, tomate, cebolla, jamón, queso, huevo, chorizo, tocino, queso cheddar, papas al hilo y cremas.",
        precio: "S/. 35.00",
        imagen: ""
      }
    ]
  },
  {
    id: "perros",
    nombre: "Perros",
    items: [
      {
        nombre: "Sencillo",
        descripcion: "Salchicha alemana, ensalada de col, zanahoria, papas al hilo, cremas y queso cheddar.",
        precio: "S/. 8.00",
        imagen: ""
      },
      {
        nombre: "Toci-perro",
        descripcion: "Salchicha alemana, ensalada de col, zanahoria, papas al hilo, cremas, tocino y queso cheddar.",
        precio: "S/. 12.00",
        imagen: ""
      },
      {
        nombre: "Pepi-perro de pollo",
        descripcion: "Salchicha alemana, ensalada de col, zanahoria, chorizo, pollo, papas al hilo, cremas, queso cheddar y tocino.",
        precio: "S/. 17.00",
        imagen: ""
      },
      {
        nombre: "Pepi-perro de carne",
        descripcion: "Salchicha alemana, ensalada de col, zanahoria, chorizo, carne, papas al hilo, cremas, queso cheddar y tocino.",
        precio: "S/. 17.00",
        imagen: ""
      },
      {
        nombre: "Pepi-perro de chancho",
        descripcion: "Salchicha alemana, ensalada de col, zanahoria, chorizo, chancho, carne, papas al hilo, cremas, queso cheddar y tocino.",
        precio: "S/. 17.00",
        imagen: ""
      },
      {
        nombre: "Polli-perro",
        descripcion: "Salchicha alemana, ensalada de col, zanahoria, papas al hilo, cremas, pollo deshilachado, tocino y queso cheddar.",
        precio: "S/. 18.00",
        imagen: ""
      },
      {
        nombre: "Mechi-perro",
        descripcion: "Salchicha alemana, ensalada de col, zanahoria, papas al hilo, cremas, carne deshilachada, tocino y queso cheddar.",
        precio: "S/. 20.00",
        imagen: ""
      }
    ]
  },
  {
    id: "pepitos",
    nombre: "Pepitos",
    items: [
      {
        nombre: "Pepito de pollo",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, chorizo, tocino, queso cheddar, papa al hilo y cremas.",
        precio: "S/. 22.00",
        imagen: ""
      },
      {
        nombre: "Pepito de chancho",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, chorizo, tocino, queso cheddar, papa al hilo y cremas.",
        precio: "S/. 22.00",
        imagen: ""
      },
      {
        nombre: "Pepito de carne",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, huevo, chorizo, tocino, queso cheddar, papas al hilo y cremas.",
        precio: "S/. 25.00",
        imagen: ""
      },
      {
        nombre: "Pepito trifásico",
        descripcion: "Carne, pollo y chancho; lechuga, tomate, cebolla, huevo, chorizo, tocino, queso cheddar, papas al hilo y cremas.",
        precio: "S/. 25.00",
        imagen: ""
      }
    ]
  },
  {
    id: "pepito-mediano",
    nombre: "Pepito Mediano",
    items: [
      {
        nombre: "Pepito mediano de pollo",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, chorizo, tocino, queso cheddar, papa al hilo y cremas.",
        precio: "S/. 32.00",
        imagen: ""
      },
      {
        nombre: "Pepito mediano de chancho",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, chorizo, tocino, queso cheddar, papa al hilo y cremas.",
        precio: "S/. 32.00",
        imagen: ""
      },
      {
        nombre: "Pepito mediano de carne",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, huevo, chorizo, tocino, queso cheddar, papas al hilo y cremas.",
        precio: "S/. 35.00",
        imagen: ""
      },
      {
        nombre: "Pepito mediano trifásico",
        descripcion: "Carne, pollo y chancho; lechuga, tomate, cebolla, huevo, chorizo, tocino, queso cheddar, papas al hilo y cremas.",
        precio: "S/. 35.00",
        imagen: ""
      }
    ]
  },
  {
    id: "pepito-jumbo",
    nombre: "Pepito Jumbo",
    items: [
      {
        nombre: "Pepito jumbo de pollo",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, chorizo, tocino, queso cheddar, papa al hilo y cremas.",
        precio: "S/. 42.00",
        imagen: ""
      },
      {
        nombre: "Pepito jumbo de chancho",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, chorizo, tocino, queso cheddar, papa al hilo y cremas.",
        precio: "S/. 42.00",
        imagen: ""
      },
      {
        nombre: "Pepito jumbo de carne",
        descripcion: "Lechuga, tomate, cebolla, jamón, queso, huevo, chorizo, tocino, queso cheddar, papas al hilo y cremas.",
        precio: "S/. 50.00",
        imagen: ""
      },
      {
        nombre: "Pepito jumbo trifásico",
        descripcion: "Carne, pollo y chancho; lechuga, tomate, cebolla, huevo, chorizo, tocino, queso cheddar, papas al hilo y cremas.",
        precio: "S/. 50.00",
        imagen: ""
      }
    ]
  },
  {
    id: "salchipapa",
    nombre: "Salchipapa",
    items: [
      {
        nombre: "Clásica",
        descripcion: "Salchipapa, papas fritas, cremas y queso.",
        precio: "S/. 14.00",
        imagen: ""
      },
      {
        nombre: "Especial",
        descripcion: "Salchipapa, papas fritas, carne, pollo, huevo, chorizo, tocino y queso.",
        precio: "S/. 24.00",
        imagen: ""
      }
    ]
  },
  {
    id: "patacon",
    nombre: "Patacón",
    items: [
      {
        nombre: "Pollo deshilachado",
        descripcion: "Ensalada, col, zanahoria, cremas y queso.",
        precio: "S/. 25.00",
        imagen: ""
      },
      {
        nombre: "Mixto",
        descripcion: "Carne y pollo deshilachados, ensalada, col, zanahoria, cremas y queso.",
        precio: "S/. 25.00",
        imagen: ""
      },
      {
        nombre: "Carne deshilachada",
        descripcion: "Ensalada, col, zanahoria, cremas y queso.",
        precio: "S/. 30.00",
        imagen: ""
      }
    ]
  },
  {
    id: "parrillas",
    nombre: "Parrillas",
    items: [
      {
        nombre: "Carne",
        descripcion: "Carne, pollo, chancho, patacón, arepa, yuca, ensalada, col y zanahoria, cremas y queso.",
        precio: "S/. 50.00",
        imagen: ""
      },
      {
        nombre: "Mediana",
        descripcion: "Carne, pollo, chancho, patacón, arepa, yuca, ensalada, col y zanahoria, cremas y queso.",
        precio: "S/. 100.00",
        imagen: ""
      },
      {
        nombre: "Grande",
        descripcion: "Carne, pollo, chancho, patacón, arepa, yuca, ensalada, col y zanahoria, cremas y queso.",
        precio: "S/. 150.00",
        imagen: ""
      }
    ]
  },
  {
    id: "broaster",
    nombre: "Broaster",
    items: [
      {
        nombre: "1/8 de pollo broaster",
        descripcion: "Arroz, papas fritas, ensalada y pollo.",
        precio: "S/. 15.00",
        imagen: ""
      },
      {
        nombre: "1/4 de pollo broaster",
        descripcion: "Arroz, papas fritas, ensalada y pollo.",
        precio: "S/. 23.00",
        imagen: ""
      }
    ]
  },
  {
    id: "clasicos",
    nombre: "Clásicos",
    items: [
      {
        nombre: "Papaya",
        descripcion: "Jugo clásico de papaya.",
        precio: "S/. 10.00",
        imagen: ""
      },
      {
        nombre: "Lúcuma",
        descripcion: "Jugo clásico de lúcuma.",
        precio: "S/. 10.00",
        imagen: ""
      },
      {
        nombre: "Mango",
        descripcion: "Jugo clásico de mango.",
        precio: "S/. 10.00",
        imagen: ""
      },
      {
        nombre: "Fresa",
        descripcion: "Jugo clásico de fresa.",
        precio: "S/. 10.00",
        imagen: ""
      },
      {
        nombre: "Piña",
        descripcion: "Jugo clásico de piña.",
        precio: "S/. 10.00",
        imagen: ""
      },
      {
        nombre: "Naranja",
        descripcion: "Jugo clásico de naranja.",
        precio: "S/. 10.00",
        imagen: ""
      },
      {
        nombre: "Plátano",
        descripcion: "Jugo clásico de plátano.",
        precio: "S/. 10.00",
        imagen: ""
      }
    ]
  },
  {
    id: "con-leche",
    nombre: "Con leche",
    items: [
      {
        nombre: "Plátano con leche",
        descripcion: "Batido de plátano con leche.",
        precio: "S/. 12.00",
        imagen: ""
      },
      {
        nombre: "Fresa con leche",
        descripcion: "Batido de fresa con leche.",
        precio: "S/. 13.00",
        imagen: ""
      },
      {
        nombre: "Papaya con leche",
        descripcion: "Batido de papaya con leche.",
        precio: "S/. 13.00",
        imagen: ""
      },
      {
        nombre: "Lúcuma con leche",
        descripcion: "Batido de lúcuma con leche.",
        precio: "S/. 13.00",
        imagen: ""
      },
      {
        nombre: "Mango con leche",
        descripcion: "Batido de mango con leche.",
        precio: "S/. 13.00",
        imagen: ""
      }
    ]
  }
];
