import express from "express";
import expressEjsLayouts from "express-ejs-layouts";
import { loadContact, findContact } from "./utils/contacts.js";

const app = express();
const port = 3000;

app.set("view engine", "ejs"); // gunakan ejs
app.use(expressEjsLayouts); // terparty midelware
app.use(express.static("public")); // buit in midleware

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
  });
});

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
