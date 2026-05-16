class CatholicDatabase {
    countries;
    storageKey = "catholic_dir_v2";

    constructor() {
        this.#countries = [];
        this.#load();
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    save() {
        const data = this.#countries.map(c => c.toJSON());
        localStorage.setItem(this.#storageKey, JSON.stringify(data));
    }

    load() {
        try {
            const raw = localStorage.getItem(this.#storageKey);
            if (raw) {
                const arr = JSON.parse(raw);
                this.#countries = arr.map(d => new Country(d));
            } else {
                this.#seedData();
            }
        } catch {
            this.#seedData();
        }
    }

    seedData() {
        const seed = [{
                id: "id-001",
                name: "Indonesia",
                capital: "Jakarta",
                continent: "Asia",
                description: "Negara kepulauan terbesar dengan komunitas Katolik yang berkembang pesat.",
                flag: "🇮🇩",
                photo: null,
                createdAt: new Date().toISOString(),
                dioceses: [{
                        id: "dioc-001",
                        name: "Keuskupan Agung Jakarta",
                        country: "Indonesia",
                        rite: "Latin",
                        description: "Keuskupan metropolitan terbesar di Indonesia, berdiri sejak 1961.",
                        photo: null,
                        createdAt: new Date().toISOString(),
                        bishops: [{
                                id: "bish-001",
                                name: "Kardinal Ignatius Suharyo Hardjoatmodjo",
                                title: "Kardinal-Uskup Agung",
                                diocese: "Keuskupan Agung Jakarta",
                                description: "Uskup Agung Jakarta dan Kardinal Indonesia.",
                                biography: "Lahir pada 9 Juni 1950 di Sedayu, Yogyakarta. Ditahbiskan imam pada 26 Januari 1976. Diangkat sebagai Uskup Agung Jakarta pada 2010 dan diangkat menjadi Kardinal oleh Paus Fransiskus pada 2019. Beliau dikenal sebagai pemimpin yang dekat dengan umat dan aktif dalam dialog antaragama.",
                                birthDate: "9 Juni 1950",
                                birthPlace: "Sedayu, Yogyakarta",
                                ordination: "26 Januari 1976",
                                consecrationDate: "2010",
                                photo: null,
                                createdAt: new Date().toISOString()
                            },
                            {
                                id: "bish-002",
                                name: "Mgr. Paskalis Bruno Syukur OFM",
                                title: "Uskup Pembantu",
                                diocese: "Keuskupan Agung Jakarta",
                                description: "Uskup Pembantu Keuskupan Agung Jakarta.",
                                biography: "Lahir pada 8 Juni 1965 di Flores, NTT. Anggota Ordo Fransiskan (OFM). Ditahbiskan sebagai uskup pada 2012. Aktif dalam karya misi dan pelayanan sosial.",
                                birthDate: "8 Juni 1965",
                                birthPlace: "Flores, NTT",
                                ordination: "1991",
                                consecrationDate: "2012",
                                photo: null,
                                createdAt: new Date().toISOString()
                            }
                        ],
                        saints: [{
                            id: "saint-001",
                            name: "Santo Petrus Kanisius",
                            description: "Doktor Gereja, pelindung Gereja Katolik di wilayah Jermanik.",
                            biography: "Santo Petrus Kanisius lahir 8 Mei 1521 di Nijmegen, Belanda. Seorang Yesuit yang gigih mempertahankan iman Katolik di masa Reformasi Protestan. Beliau menulis katekismus yang diterjemahkan ke banyak bahasa dan menjadi alat evangelisasi yang sangat efektif.",
                            birthDate: "8 Mei 1521",
                            birthPlace: "Nijmegen, Belanda",
                            deathDate: "21 Desember 1597",
                            feastDay: "21 Desember",
                            canonizationDate: "1925",
                            patronOf: "Gereja Katolik Jermanik, katekis",
                            photo: null,
                            createdAt: new Date().toISOString()
                        }]
                    },
                    {
                        id: "dioc-002",
                        name: "Keuskupan Agung Semarang",
                        country: "Indonesia",
                        rite: "Latin",
                        description: "Keuskupan metropolitan di Jawa Tengah dengan sejarah misi yang panjang.",
                        photo: null,
                        createdAt: new Date().toISOString(),
                        bishops: [{
                            id: "bish-003",
                            name: "Mgr. Robertus Rubiyatmoko",
                            title: "Uskup Agung",
                            diocese: "Keuskupan Agung Semarang",
                            description: "Uskup Agung Semarang sejak 2017.",
                            biography: "Lahir pada 15 September 1960 di Klaten, Jawa Tengah. Ditahbiskan imam pada 1987 dan ditahbiskan sebagai Uskup Agung Semarang pada 2017. Aktif dalam pastoral keluarga dan pendidikan Katolik.",
                            birthDate: "15 September 1960",
                            birthPlace: "Klaten, Jawa Tengah",
                            ordination: "1987",
                            consecrationDate: "2017",
                            photo: null,
                            createdAt: new Date().toISOString()
                        }],
                        saints: []
                    }
                ]
            },
            {
                id: "id-002",
                name: "Vatikan",
                capital: "Vatikan City",
                continent: "Eropa",
                description: "Pusat Gereja Katolik Roma, dipimpin oleh Paus sebagai kepala Gereja universal.",
                flag: "🇻🇦",
                photo: null,
                createdAt: new Date().toISOString(),
                dioceses: [{
                    id: "dioc-003",
                    name: "Keuskupan Roma",
                    country: "Vatikan",
                    rite: "Latin",
                    description: "Keuskupan tertua dan paling berpengaruh, dipimpin langsung oleh Paus.",
                    photo: null,
                    createdAt: new Date().toISOString(),
                    bishops: [{
                        id: "bish-004",
                        name: "Paus Fransiskus (Jorge Mario Bergoglio)",
                        title: "Paus / Uskup Roma",
                        diocese: "Keuskupan Roma",
                        description: "Paus ke-266 Gereja Katolik, pertama dari Amerika Latin.",
                        biography: "Lahir 17 Desember 1936 di Buenos Aires, Argentina. Anggota Serikat Yesus (Yesuit). Ditahbiskan imam 13 Desember 1969. Dipilih menjadi Paus pada 13 Maret 2013, mengambil nama Fransiskus sebagai penghormatan kepada Santo Fransiskus dari Assisi. Dikenal dengan ajaran tentang misericordia (belas kasih), kepedulian terhadap kaum miskin, dan dialog antaragama.",
                        birthDate: "17 Desember 1936",
                        birthPlace: "Buenos Aires, Argentina",
                        ordination: "13 Desember 1969",
                        consecrationDate: "13 Maret 2013",
                        photo: null,
                        createdAt: new Date().toISOString()
                    }],
                    saints: [{
                            id: "saint-002",
                            name: "Santo Petrus",
                            description: "Rasul pertama dan Paus pertama Gereja Katolik.",
                            biography: "Petrus, nama aslinya Simon, adalah seorang nelayan dari Galilea. Dipanggil oleh Yesus menjadi salah satu dari dua belas rasul. Yesus menyebutnya 'Petrus' (batu karang) dan menjanjikan untuk membangun Gereja-Nya di atas dia. Ia menjadi pemimpin para rasul dan Uskup Roma pertama. Mati martir di Roma sekitar tahun 64-68 M.",
                            birthDate: "Sekitar 1 SM",
                            birthPlace: "Betsaida, Galilea",
                            deathDate: "Sekitar 64-68 M",
                            feastDay: "29 Juni",
                            canonizationDate: "Pra-Kongregasi",
                            patronOf: "Para paus, nelayan, pembuat kunci, Roma",
                            photo: null,
                            createdAt: new Date().toISOString()
                        },
                        {
                            id: "saint-003",
                            name: "Santa Theresia dari Lisieux",
                            description: "Doktor Gereja, dikenal dengan 'Jalan Kecil' menuju kekudusan.",
                            biography: "Maria Françoise-Thérèse Martin lahir 2 Januari 1873 di Alençon, Prancis. Masuk biara Karmel di usia 15 tahun. Menulis otobiografi 'Kisah Sebuah Jiwa' yang menjadi klasik spiritualitas Kristiani. Wafat pada 30 September 1897 karena tuberkulosis. Dikanonisasi pada 1925 dan diangkat sebagai Doktor Gereja pada 1997.",
                            birthDate: "2 Januari 1873",
                            birthPlace: "Alençon, Prancis",
                            deathDate: "30 September 1897",
                            feastDay: "1 Oktober",
                            canonizationDate: "1925",
                            patronOf: "Para misionaris, Prancis, penderita sakit, florist",
                            photo: null,
                            createdAt: new Date().toISOString()
                        }
                    ]
                }]
            }
        ];
        this.#countries = seed.map(d => new Country(d));
        this.#save();
    }

    // ====== READ (Public) ======
    getAllCountries() { return this.#countries.map(c => c.toJSON()); }
    getCountry(id) { return this.#countries.find(c => c.id === id) ? .toJSON() || null; }
    getDiocese(countryId, dioceseId) {
        const c = this.#countries.find(c => c.id === countryId);
        return c ? .getDiocese(dioceseId) ? .toJSON() || null;
    }
    getBishop(countryId, dioceseId, bishopId) {
        const c = this.#countries.find(c => c.id === countryId);
        const d = c ? .getDiocese(dioceseId);
        return d ? .getBishop(bishopId) ? .toJSON() || null;
    }
    getSaint(countryId, dioceseId, saintId) {
        const c = this.#countries.find(c => c.id === countryId);
        const d = c ? .getDiocese(dioceseId);
        return d ? .getSaint(saintId) ? .toJSON() || null;
    }

    // ====== CREATE ======
    addCountry(data) {
        const country = new Country({...data, id: this.#generateId(), createdAt: new Date().toISOString() });
        this.#countries.push(country);
        this.#save();
        return country.toJSON();
    }
    addDiocese(countryId, data) {
        const c = this.#countries.find(c => c.id === countryId);
        if (!c) throw new Error("Negara tidak ditemukan");
        const d = new Diocese({...data, id: this.#generateId(), createdAt: new Date().toISOString() });
        c.addDiocese(d);
        this.#save();
        return d.toJSON();
    }
    addBishop(countryId, dioceseId, data) {
        const c = this.#countries.find(c => c.id === countryId);
        const d = c ? .getDiocese(dioceseId);
        if (!d) throw new Error("Keuskupan tidak ditemukan");
        const b = new Bishop({...data, id: this.#generateId(), createdAt: new Date().toISOString() });
        d.addBishop(b);
        this.#save();
        return b.toJSON();
    }
    addSaint(countryId, dioceseId, data) {
        const c = this.#countries.find(c => c.id === countryId);
        const d = c ? .getDiocese(dioceseId);
        if (!d) throw new Error("Keuskupan tidak ditemukan");
        const s = new Saint({...data, id: this.#generateId(), createdAt: new Date().toISOString() });
        d.addSaint(s);
        this.#save();
        return s.toJSON();
    }

    // ====== UPDATE ======
    updateCountry(id, data) {
        const c = this.#countries.find(c => c.id === id);
        if (!c) throw new Error("Negara tidak ditemukan");
        if (data.name) c._setName(data.name);
        if (data.description) c._setDescription(data.description);
        if (data.photo !== undefined) c._setPhoto(data.photo);
        if (data.capital) c._setCapital(data.capital);
        if (data.continent) c._setContinent(data.continent);
        if (data.flag) c._setFlag(data.flag);
        this.#save();
        return c.toJSON();
    }
    updateDiocese(countryId, dioceseId, data) {
        const c = this.#countries.find(c => c.id === countryId);
        const d = c ? .getDiocese(dioceseId);
        if (!d) throw new Error("Keuskupan tidak ditemukan");
        if (data.name) d._setName(data.name);
        if (data.description) d._setDescription(data.description);
        if (data.photo !== undefined) d._setPhoto(data.photo);
        if (data.rite) d._setRite(data.rite);
        this.#save();
        return d.toJSON();
    }
    updateBishop(countryId, dioceseId, bishopId, data) {
        const c = this.#countries.find(c => c.id === countryId);
        const d = c ? .getDiocese(dioceseId);
        const b = d ? .getBishop(bishopId);
        if (!b) throw new Error("Uskup tidak ditemukan");
        if (data.name) b._setName(data.name);
        if (data.description) b._setDescription(data.description);
        if (data.biography) b._setBiography(data.biography);
        if (data.photo !== undefined) b._setPhoto(data.photo);
        if (data.title) b._setTitle(data.title);
        if (data.birthDate) b._setBirthDate(data.birthDate);
        if (data.birthPlace) b._setBirthPlace(data.birthPlace);
        if (data.ordination) b._setOrdination(data.ordination);
        this.#save();
        return b.toJSON();
    }
    updateSaint(countryId, dioceseId, saintId, data) {
        const c = this.#countries.find(c => c.id === countryId);
        const d = c ? .getDiocese(dioceseId);
        const s = d ? .getSaint(saintId);
        if (!s) throw new Error("Orang Kudus tidak ditemukan");
        if (data.name) s._setName(data.name);
        if (data.description) s._setDescription(data.description);
        if (data.biography) s._setBiography(data.biography);
        if (data.photo !== undefined) s._setPhoto(data.photo);
        if (data.feastDay) s._setFeastDay(data.feastDay);
        if (data.patronOf) s._setPatronOf(data.patronOf);
        if (data.canonizationDate) s._setCanonizationDate(data.canonizationDate);
        this.#save();
        return s.toJSON();
    }

    // ====== DELETE ======
    deleteCountry(id) {
        this.#countries = this.#countries.filter(c => c.id !== id);
        this.#save();
    }
    deleteDiocese(countryId, dioceseId) {
        const c = this.#countries.find(c => c.id === countryId);
        if (!c) throw new Error("Negara tidak ditemukan");
        c.removeDiocese(dioceseId);
        this.#save();
    }
    deleteBishop(countryId, dioceseId, bishopId) {
        const c = this.#countries.find(c => c.id === countryId);
        const d = c ? .getDiocese(dioceseId);
        if (!d) throw new Error("Keuskupan tidak ditemukan");
        d.removeBishop(bishopId);
        this.#save();
    }
    deleteSaint(countryId, dioceseId, saintId) {
        const c = this.#countries.find(c => c.id === countryId);
        const d = c ? .getDiocese(dioceseId);
        if (!d) throw new Error("Keuskupan tidak ditemukan");
        d.removeSaint(saintId);
        this.#save();
    }
}

// ====== CLIENT READ-ONLY PROXY (Encapsulation: no CRUD) ======
class CatholicDirectoryClient {#
    db;
    constructor(db) { this.#db = db; }
    getAllCountries() { return this.#db.getAllCountries(); }
    getCountry(id) { return this.#db.getCountry(id); }
    getDiocese(cId, dId) { return this.#db.getDiocese(cId, dId); }
    getBishop(cId, dId, bId) { return this.#db.getBishop(cId, dId, bId); }
    getSaint(cId, dId, sId) { return this.#db.getSaint(cId, dId, sId); }
}

// Singleton instances
const DB = new CatholicDatabase();
const ClientAPI = new CatholicDirectoryClient(DB);