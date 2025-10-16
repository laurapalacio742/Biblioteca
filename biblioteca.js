var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Publicacion = /** @class */ (function () {
    function Publicacion(titulo, autor, anio) {
        this.disponible = true;
        this.titulo = titulo;
        this.autor = autor;
        this.anio = anio;
    }
    Publicacion.prototype.mostrarInfo = function () {
        console.log("".concat(this.titulo, " - ").concat(this.autor, " (").concat(this.anio, ") | Disponible: ").concat(this.disponible));
    };
    Publicacion.prototype.prestar = function () {
        this.disponible = false;
    };
    Publicacion.prototype.devolver = function () {
        this.disponible = true;
    };
    return Publicacion;
}());
var Libro = /** @class */ (function (_super) {
    __extends(Libro, _super);
    function Libro(titulo, autor, anio, paginas, genero) {
        var _this = _super.call(this, titulo, autor, anio) || this;
        _this.paginas = paginas;
        _this.genero = genero;
        return _this;
    }
    Libro.prototype.mostrarInfo = function () {
        console.log("Libro: \"".concat(this.titulo, "\" - ").concat(this.autor, " | G\u00E9nero: ").concat(this.genero, " | Disponible: ").concat(this.disponible));
    };
    return Libro;
}(Publicacion));
var Revista = /** @class */ (function (_super) {
    __extends(Revista, _super);
    function Revista(titulo, autor, anio, numeroEdicion, mes) {
        var _this = _super.call(this, titulo, autor, anio) || this;
        _this.numeroEdicion = numeroEdicion;
        _this.mesPublicacion = mes;
        return _this;
    }
    Revista.prototype.mostrarInfo = function () {
        console.log("Revista: \"".concat(this.titulo, "\" - ").concat(this.autor, " | Edici\u00F3n: ").concat(this.numeroEdicion, " | Mes: ").concat(this.mesPublicacion, " | Disponible: ").concat(this.disponible));
    };
    return Revista;
}(Publicacion));
var Lector = /** @class */ (function () {
    function Lector(nombre) {
        this.prestamos = [];
        this.nombre = nombre;
    }
    Lector.prototype.prestar = function (pub) {
        if (pub.disponible) {
            pub.prestar();
            this.prestamos.push(pub);
        }
        else {
            console.log("".concat(this.nombre, " intent\u00F3 prestar \"").concat(pub.titulo, "\", pero no est\u00E1 disponible."));
        }
    };
    Lector.prototype.mostrarHistorial = function () {
        var lista = this.prestamos.length ? this.prestamos.map(function (p) { return p.titulo; }).join(", ") : "ninguna";
        console.log("".concat(this.nombre, " prest\u00F3: ").concat(lista));
    };
    return Lector;
}());
var libro1 = new Libro("El Hobbit", "Tolkien", 1937, 310, "Fantasía");
var libro2 = new Libro("Cien años de soledad", "García Márquez", 1967, 417, "Realismo mágico");
var revista1 = new Revista("National Geographic", "Varios", 2024, 320, "Octubre");
var lector1 = new Lector("Ana");
var lector2 = new Lector("Luis");
lector1.prestar(libro1);
lector1.prestar(revista1);
lector2.prestar(libro1);
libro1.mostrarInfo();
libro2.mostrarInfo();
revista1.mostrarInfo();
lector1.mostrarHistorial();
lector2.mostrarHistorial();
