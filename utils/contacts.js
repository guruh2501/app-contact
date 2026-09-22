import fs from "node:fs";
import process from "node:process";

const input = process.stdin;
const output = process.stdout;

// membuat folder data
const dirPath = "./data";
if (!fs.existsSync(dirPath)) {
  fs.mkdirSync(dirPath);
}

// membuat file .json
const filePath = "./data/contact.json";
if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, "[]", "utf-8");
}

// load contact
const loadContact = () => {
  const file = fs.readFileSync("data/contact.json", "utf-8");
  const contact = JSON.parse(file);
  return contact;
};

// cari contact berdasarkan nama
const findContact = (nama) => {
  const contact = loadContact();
  const c = contact.find((i) => i.nama.toLowerCase() === nama.toLowerCase());
  return c;
};

// menimpa file .json dengan baru
const saveContact = (contacts) => {
  fs.writeFileSync("data/contact.json", JSON.stringify(contacts, null, 2));
};

// nambah contact
const addContact = (contact) => {
  const contacts = loadContact();
  contacts.push(contact);
  saveContact(contacts);
};

// cek nama duplikat
const cekDuplikat = (nama) => {
  const contacts = loadContact();
  return contacts.find((contact) => contact.nama === nama);
};
// // simpan fungsi simpan
// const simpanContact = (nama, email, nohp) => {
//   const jwb = { nama, email, nohp };
//   contact = loadContact();

//   // cek duplikat nama
//   const duplikat = contact.find((jwb) => jwb.nama === nama);
//   if (duplikat) {
//     console.log(chalk.red("Contact sudah ada"));
//     return false;
//   }

//   // cek format email
//   if (!validator.isEmail(email)) {
//     console.log(chalk.red("Format email tidak valid"));
//     return false;
//   }

//   // cek duplikat email
//   const duplikatEmail = contact.find((jwb) => jwb.email === email);

//   if (duplikatEmail) {
//     console.log(chalk.red("Email sudah ada"));
//     return false;
//   }

//   // cek format nohp
//   if (!validator.isMobilePhone(nohp, "id-ID")) {
//     console.log(chalk.red("Format nohp tidak valid"));
//     return false;
//   }

//   // cek duplikat nohp
//   const duplikatNohp = contact.find((jwb) => jwb.nohp === nohp);

//   if (duplikatNohp) {
//     console.log(chalk.red("noHP sudah ada"));
//     return false;
//   }

//   contact.push(jwb);

//   fs.writeFileSync("data/contact.json", JSON.stringify(contact, null, 2));
//   console.log(chalk.green("terimaKasih data telah disimpan!"));
// };

// // list contact nama & nohp
// const listContact = () => {
//   const contact = loadContact();
//   console.log(chalk.blueBright("Daftar Contact:"));
//   contact.forEach((cont, i) => {
//     console.log(`${i + 1}. ${cont.nama} - ${cont.nohp}`);
//   });
// };

// // detail nama
// const detailContact = (nama) => {
//   const contact = loadContact();
//   const cont = contact.find((i) => i.nama.toLowerCase() === nama.toLowerCase());
//   if (!cont) {
//     console.log(chalk.red(`${nama} tidak di temukan`));
//     return false;
//   }
//   console.log(chalk.blueBright(cont.nama));
//   console.log(cont.nohp);
//   if (cont.email) {
//     console.log(cont.email);
//   }
// };

// // delete contact
// const deleteContact = (nama) => {
//   const contact = loadContact();
//   const newContact = contact.filter(
//     (i) => i.nama.toLowerCase() !== nama.toLowerCase(),
//   );

//   if (contact.length === newContact.length) {
//     console.log(chalk.red(`${nama} tidak di temukan`));
//     return false;
//   }
//   fs.writeFileSync("data/contact.json", JSON.stringify(newContact, null, 2));
//   console.log(chalk.green(`${nama} berhasil dihapus!`));
// };

export { loadContact, findContact, addContact, cekDuplikat };
