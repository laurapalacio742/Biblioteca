class Publicacion {
  titulo: string
  autor: string
  anio: number
  disponible: boolean = true

  constructor(titulo: string, autor: string, anio: number) {
    this.titulo = titulo
    this.autor = autor
    this.anio = anio
  }

  mostrarInfo() {
    console.log(`${this.titulo} - ${this.autor} (${this.anio}) | Disponible: ${this.disponible}`)
  }

  prestar() {
    this.disponible = false
  }

  devolver() {
    this.disponible = true
  }
}

class Libro extends Publicacion {
  paginas: number
  genero: string

  constructor(titulo: string, autor: string, anio: number, paginas: number, genero: string) {
    super(titulo, autor, anio)
    this.paginas = paginas
    this.genero = genero
  }

  mostrarInfo() {
    console.log(`Libro: "${this.titulo}" - ${this.autor} | Género: ${this.genero} | Disponible: ${this.disponible}`)
  }
}

class Revista extends Publicacion {
  numeroEdicion: number
  mesPublicacion: string

  constructor(titulo: string, autor: string, anio: number, numeroEdicion: number, mes: string) {
    super(titulo, autor, anio)
    this.numeroEdicion = numeroEdicion
    this.mesPublicacion = mes
  }

  mostrarInfo() {
    console.log(`Revista: "${this.titulo}" - ${this.autor} | Edición: ${this.numeroEdicion} | Mes: ${this.mesPublicacion} | Disponible: ${this.disponible}`)
  }
}

class Lector {
  nombre: string
  prestamos: Publicacion[] = []

  constructor(nombre: string) {
    this.nombre = nombre
  }

  prestar(pub: Publicacion) {
    if (pub.disponible) {
      pub.prestar()
      this.prestamos.push(pub)
    } else {
      console.log(`${this.nombre} intentó prestar "${pub.titulo}", pero no está disponible.`)
    }
  }

  mostrarHistorial() {
    let lista = this.prestamos.length ? this.prestamos.map(p => p.titulo).join(", ") : "ninguna"
    console.log(`${this.nombre} prestó: ${lista}`)
  }
}

const libro1 = new Libro("El Hobbit", "Tolkien", 1937, 310, "Fantasía")
const libro2 = new Libro("Cien años de soledad", "García Márquez", 1967, 417, "Realismo mágico")
const revista1 = new Revista("National Geographic", "Varios", 2024, 320, "Octubre")

const lector1 = new Lector("Ana")
const lector2 = new Lector("Luis")

lector1.prestar(libro1)
lector1.prestar(revista1)
lector2.prestar(libro1)

libro1.mostrarInfo()
libro2.mostrarInfo()
revista1.mostrarInfo()

lector1.mostrarHistorial()
lector2.mostrarHistorial()
