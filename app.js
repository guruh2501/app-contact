import express from "express";
import expressEjsLayouts from "express-ejs-layouts";
import "dotenv/config";
import connectDB from "./config/db.js";

import {
  loadContact,
  findContact,
  addContact,
  cekDuplikat,
  deleteContact,
  updateContacts,
} from "./utils/contacts.js";

import { body, validationResult, check } from "express-validator";
import session from "express-session";
import cookieParser from "cookie-parser";
import flash from "connect-flash";

const app = express();
const port = 3000;

// konfigurasi EJS
app.set("view engine", "ejs");
app.use(expressEjsLayouts);
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

// konfigurasi flash
app.use(cookieParser("secret"));

app.use(
  session({
    secret: "secret",
    resave: true,
    saveUninitialized: true,
  }),
);

app.use(flash());

// koneksi database
let dbPromise;

app.use(async (req, res, next) => {
  try {
    if (!dbPromise) {
      dbPromise = connectDB().catch((error) => {
        dbPromise = null;
        throw error;
      });
    }

    await dbPromise;
    next();
  } catch (error) {
    next(error);
  }
});

// halaman home
app.get("/", (req, res) => {
  const mhs = [
    {
      nama: "dimas prayoga",
      email: "dimas@gmail.com",
    },
    {
      nama: "robi pangestu",
      email: "robi@gmail.com",
    },
    {
      nama: "rifki apriansyah",
      email: "rifky@gmail.com",
    },
  ];

  res.render("index", {
    layout: "layouts/main-layout",
    nama: "Guruh Guniawan",
    title: "halaman home",
    mhs,
  });
});

// halaman about
app.get("/about", (req, res) => {
  res.render("about", {
    layout: "layouts/main-layout",
    title: "halaman about",
  });
});

// menampilkan semua contact
app.get("/contact", async (req, res) => {
  const contacts = await loadContact();

  res.render("contact", {
    layout: "layouts/main-layout",
    title: "halaman contact",
    contacts,
    msg: req.flash("msg"),
  });
});

// halaman tambah contact
app.get("/contact/add", (req, res) => {
  res.render("add-contact", {
    layout: "layouts/main-layout",
    title: "halaman tambah data contact",
  });
});

// menambahkan contact
app.post(
  "/contact",
  body("nama").custom(async (value) => {
    const duplikat = await cekDuplikat(value);

    if (duplikat) {
      throw new Error("Nama Contact sudah ada!");
    }

    return true;
  }),
  check("email", "email tidak valid!").isEmail(),
  check("nohp", "nohp tidak valid!").isMobilePhone("id-ID"),
  async (req, res) => {
    const error = validationResult(req);

    if (!error.isEmpty()) {
      return res.render("add-contact", {
        layout: "layouts/main-layout",
        title: "form tambah data contact",
        errors: error.array(),
      });
    }

    await addContact(req.body);

    req.flash("msg", "Data contact berhasil ditambahkan!");
    res.redirect("/contact");
  },
);

// menghapus contact
app.get("/contact/delete/:nama", async (req, res) => {
  const contact = await findContact(req.params.nama);

  if (!contact) {
    return res.status(404).send("<h1>404</h1>");
  }

  await deleteContact(req.params.nama);

  req.flash("msg", "Data contact berhasil dihapus!");
  res.redirect("/contact");
});

// halaman edit contact
app.get("/contact/edit/:nama", async (req, res) => {
  const contact = await findContact(req.params.nama);

  if (!contact) {
    return res.status(404).send("<h1>404</h1>");
  }

  res.render("edit-contact", {
    layout: "layouts/main-layout",
    title: "halaman ubah data contact",
    contact,
  });
});

// mengubah contact
app.post(
  "/contact/update",
  body("nama").custom(async (value, { req }) => {
    if (value !== req.body.oldNama) {
      const duplikat = await cekDuplikat(value);

      if (duplikat) {
        throw new Error("Nama Contact sudah ada!");
      }
    }

    return true;
  }),
  check("email", "email tidak valid!").isEmail(),
  check("nohp", "nohp tidak valid!").isMobilePhone("id-ID"),
  async (req, res) => {
    const error = validationResult(req);

    if (!error.isEmpty()) {
      return res.render("edit-contact", {
        layout: "layouts/main-layout",
        title: "form ubah data contact",
        errors: error.array(),
        contact: req.body,
      });
    }

    await updateContacts(req.body);

    req.flash("msg", "Data contact berhasil diubah!");
    res.redirect("/contact");
  },
);

// halaman detail contact
app.get("/contact/:nama", async (req, res) => {
  const contact = await findContact(req.params.nama);

  if (!contact) {
    return res.status(404).send("<h1>404</h1>");
  }

  res.render("detail", {
    layout: "layouts/main-layout",
    title: "halaman detail contact",
    contact,
  });
});

// halaman 404
app.use((req, res) => {
  res.status(404).send("<h1>404</h1>");
});

// error handler
app.use((error, req, res, next) => {
  console.error(error);

  res.status(500).send("Terjadi kesalahan pada server.");
});

// menjalankan server lokal
if (process.env.NODE_ENV !== "production") {
  app.listen(port, () => {
    console.log(`Server running http://localhost:${port}`);
  });
}

// export aplikasi untuk Vercel
export default app;
