import express from "express";
import expressEjsLayouts from "express-ejs-layouts";
import {
  loadContact,
  findContact,
  addContact,
  cekDuplikat,
  deleteContact,
  updateContacts,
} from "./utils/contacts.js";
import { body, query, validationResult, check } from "express-validator";
import session from "express-session";
import cookieParser from "cookie-parser";
import flash from "connect-flash";

const app = express();
const port = 3000;

app.set("view engine", "ejs"); // gunakan ejs
app.use(expressEjsLayouts); // terparty midelware
app.use(express.static("public")); // buit in midleware
app.use(express.urlencoded());

// configurasi flash
app.use(cookieParser("secret"));
app.use(
  session({
    secret: "secret",
    resave: true,
    saveUninitialized: true,
  }),
);
app.use(flash());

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

app.get("/about", (req, res) => {
  res.render("about", {
    layout: "layouts/main-layout",
    title: "halaman about",
  });
});

app.get("/contact", (req, res) => {
  const contacts = loadContact();
  res.render("contact", {
    layout: "layouts/main-layout",
    title: "halaman contact",
    contacts,
    msg: req.flash("msg"),
  });
});

app.get("/contact/add", (req, res) => {
  res.render("add-contact", {
    layout: "layouts/main-layout",
    title: "halaman tambah data contact",
  });
});

app.post(
  "/contact",
  body("nama").custom((value) => {
    const duplikat = cekDuplikat(value);
    if (duplikat) {
      throw new Error("Nama Contact sudah ada!");
    }
    return true;
  }),
  check(`email`, "email tidak valid!").isEmail(),
  check("nohp", "nohp tidak valid!").isMobilePhone("id-ID"),
  (req, res) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      // return res.status(404).json({ error: error.array() });
      res.render("add-contact", {
        layout: "layouts/main-layout",
        title: "form tambah data contact",
        errors: error.array(),
      });
    } else {
      addContact(req.body);
      req.flash("msg", "Data contact berhasil ditambahkan!");
      res.redirect("/contact");
    }
  },
);

app.get("/contact/delete/:nama", (req, res) => {
  const contact = findContact(req.params.nama);
  if (!contact) {
    res.status(404);
    res.send("<h1>404</h1>");
  } else {
    deleteContact(req.params.nama);
    req.flash("msg", "Data contact berhasil dihapus!");
    res.redirect("/contact");
  }
});

app.get("/contact/edit/:nama", (req, res) => {
  const contact = findContact(req.params.nama);
  res.render("edit-contact", {
    layout: "layouts/main-layout",
    title: "halaman ubah data contact",
    contact,
  });
});

app.post(
  "/contact/update",
  body("nama").custom((value, { req }) => {
    const duplikat = cekDuplikat(value);
    if (value !== req.body.oldNama && duplikat) {
      throw new Error("Nama Contact sudah ada!");
    }
    return true;
  }),
  check(`email`, "email tidak valid!").isEmail(),
  check("nohp", "nohp tidak valid!").isMobilePhone("id-ID"),
  (req, res) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      res.render("edit-contact", {
        layout: "layouts/main-layout",
        title: "form ubah data contact",
        errors: error.array(),
        contact: req.body,
      });
    } else {
      updateContacts(req.body);
      req.flash("msg", "Data contact berhasil diubah!");
      res.redirect("/contact");
    }
  },
);

app.get("/contact/:nama", (req, res) => {
  const contact = findContact(req.params.nama);
  res.render("detail", {
    layout: "layouts/main-layout",
    title: "halaman detail contact",
    contact,
  });
});

app.use("/", (req, res) => {
  res.status(404);
  res.send("<h1>404</h1>");
});

app.listen(port, () => {
  console.log(`Server in running http://localhost:${port}...`);
});
