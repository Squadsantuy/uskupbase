// ============================================================
// OOP 4 PILAR: Encapsulation, Inheritance, Polymorphism, Abstraction
// ============================================================

// ABSTRACTION: Abstract base class
class Entity {
    id;
    name;
    description;
    photo;
    createdAt;

    constructor({ id, name, description, photo = null, createdAt }) {
        if (new.target === Entity) throw new Error("Entity is abstract");
        this.#id = id;
        this.#name = name;
        this.#description = description;
        this.#photo = photo;
        this.#createdAt = createdAt || new Date().toISOString();
    }

    // ENCAPSULATION: Getters only (read-only for client)
    get id() { return this.#id; }
    get name() { return this.#name; }
    get description() { return this.#description; }
    get photo() { return this.#photo; }
    get createdAt() { return this.#createdAt; }

    // POLYMORPHISM: Each subclass overrides this
    getType() { return "entity"; }
    toCard() { return { id: this.#id, name: this.#name, description: this.#description, photo: this.#photo }; }
    toJSON() {
        return {
            id: this.#id,
            name: this.#name,
            description: this.#description,
            photo: this.#photo,
            createdAt: this.#createdAt,
            type: this.getType()
        };
    }

    // Protected setters (only accessible via subclass server methods)
    _setName(v) { this.#name = v; }
    _setDescription(v) { this.#description = v; }
    _setPhoto(v) { this.#photo = v; }
}

// INHERITANCE: Country extends Entity
class Country extends Entity {#
    capital;#
    continent;#
    flag;#
    dioceses;

    constructor(data) {
        super(data);
        this.#capital = data.capital || "";
        this.#continent = data.continent || "";
        this.#flag = data.flag || "";
        this.#dioceses = (data.dioceses || []).map(d => d instanceof Diocese ? d : new Diocese(d));
    }

    get capital() { return this.#capital; }
    get continent() { return this.#continent; }
    get flag() { return this.#flag; }
    get dioceses() { return [...this.#dioceses]; }

    getType() { return "country"; }

    toCard() {
        return {...super.toCard(), capital: this.#capital, continent: this.#continent, flag: this.#flag };
    }

    toJSON() {
        return {...super.toJSON(), capital: this.#capital, continent: this.#continent, flag: this.#flag, dioceses: this.#dioceses.map(d => d.toJSON()) };
    }

    addDiocese(diocese) { this.#dioceses.push(diocese); }
    removeDiocese(id) { this.#dioceses = this.#dioceses.filter(d => d.id !== id); }
    getDiocese(id) { return this.#dioceses.find(d => d.id === id) || null; }
    _setCapital(v) { this.#capital = v; }
    _setContinent(v) { this.#continent = v; }
    _setFlag(v) { this.#flag = v; }
    _setDioceses(arr) { this.#dioceses = arr; }
}

// INHERITANCE: Diocese extends Entity
class Diocese extends Entity {#
    country;#
    rite;#
    bishops;#
    saints;

    constructor(data) {
        super(data);
        this.#country = data.country || "";
        this.#rite = data.rite || "Latin";
        this.#bishops = (data.bishops || []).map(b => b instanceof Bishop ? b : new Bishop(b));
        this.#saints = (data.saints || []).map(s => s instanceof Saint ? s : new Saint(s));
    }

    get country() { return this.#country; }
    get rite() { return this.#rite; }
    get bishops() { return [...this.#bishops]; }
    get saints() { return [...this.#saints]; }

    getType() { return "diocese"; }

    toCard() { return {...super.toCard(), country: this.#country, rite: this.#rite }; }
    toJSON() {
        return {...super.toJSON(), country: this.#country, rite: this.#rite, bishops: this.#bishops.map(b => b.toJSON()), saints: this.#saints.map(s => s.toJSON()) };
    }

    addBishop(bishop) { this.#bishops.push(bishop); }
    removeBishop(id) { this.#bishops = this.#bishops.filter(b => b.id !== id); }
    getBishop(id) { return this.#bishops.find(b => b.id === id) || null; }
    addSaint(saint) { this.#saints.push(saint); }
    removeSaint(id) { this.#saints = this.#saints.filter(s => s.id !== id); }
    getSaint(id) { return this.#saints.find(s => s.id === id) || null; }
    _setRite(v) { this.#rite = v; }
    _setCountry(v) { this.#country = v; }
}

// INHERITANCE: Person extends Entity (abstract)
class Person extends Entity {#
    birthDate;#
    birthPlace;#
    biography;

    constructor(data) {
        super(data);
        if (new.target === Person) throw new Error("Person is abstract");
        this.#birthDate = data.birthDate || "";
        this.#birthPlace = data.birthPlace || "";
        this.#biography = data.biography || "";
    }

    get birthDate() { return this.#birthDate; }
    get birthPlace() { return this.#birthPlace; }
    get biography() { return this.#biography; }

    toJSON() {
        return {...super.toJSON(), birthDate: this.#birthDate, birthPlace: this.#birthPlace, biography: this.#biography };
    }

    _setBirthDate(v) { this.#birthDate = v; }
    _setBirthPlace(v) { this.#birthPlace = v; }
    _setBiography(v) { this.#biography = v; }
}

// INHERITANCE: Bishop extends Person
class Bishop extends Person {#
    diocese;#
    ordination;#
    title;#
    consecrationDate;

    constructor(data) {
        super(data);
        this.#diocese = data.diocese || "";
        this.#ordination = data.ordination || "";
        this.#title = data.title || "Uskup";
        this.#consecrationDate = data.consecrationDate || "";
    }

    get diocese() { return this.#diocese; }
    get ordination() { return this.#ordination; }
    get title() { return this.#title; }
    get consecrationDate() { return this.#consecrationDate; }

    getType() { return "bishop"; }
    toCard() { return {...super.toCard(), diocese: this.#diocese, title: this.#title }; }
    toJSON() { return {...super.toJSON(), diocese: this.#diocese, ordination: this.#ordination, title: this.#title, consecrationDate: this.#consecrationDate }; }
    _setDiocese(v) { this.#diocese = v; }
    _setOrdination(v) { this.#ordination = v; }
    _setTitle(v) { this.#title = v; }
}

// INHERITANCE: Saint extends Person
class Saint extends Person {#
    feastDay;#
    canonizationDate;#
    patronOf;#
    deathDate;

    constructor(data) {
        super(data);
        this.#feastDay = data.feastDay || "";
        this.#canonizationDate = data.canonizationDate || "";
        this.#patronOf = data.patronOf || "";
        this.#deathDate = data.deathDate || "";
    }

    get feastDay() { return this.#feastDay; }
    get canonizationDate() { return this.#canonizationDate; }
    get patronOf() { return this.#patronOf; }
    get deathDate() { return this.#deathDate; }

    getType() { return "saint"; }
    toCard() { return {...super.toCard(), feastDay: this.#feastDay, patronOf: this.#patronOf }; }
    toJSON() { return {...super.toJSON(), feastDay: this.#feastDay, canonizationDate: this.#canonizationDate, patronOf: this.#patronOf, deathDate: this.#deathDate }; }
    _setFeastDay(v) { this.#feastDay = v; }
    _setCanonizationDate(v) { this.#canonizationDate = v; }
    _setPatronOf(v) { this.#patronOf = v; }
}