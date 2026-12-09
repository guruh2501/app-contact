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
const filePath = "./data/contacts.json";
if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, "[]", "utf-8");
}

// load contact
const loadContact = () => {
  const file = fs.readFileSync("data/contacts.json", "utf-8");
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
  fs.writeFileSync("data/contacts.json", JSON.stringify(contacts, null, 2));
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

// hapus contact
const deleteContact = (nama) => {
  const contacts = loadContact();
  const filter = contacts.filter((contact) => contact.nama !== nama);
  saveContact(filter);
};

// mengubah data
const updateContacts = (contactBaru) => {
  const contacts = loadContact();
  const filter = contacts.filter(
    (contact) => contact.nama !== contactBaru.oldNama,
  );
  delete contactBaru.oldNama;
  filter.push(contactBaru);
  saveContact(filter);
};

export {
  loadContact,
  findContact,
  addContact,
  cekDuplikat,
  deleteContact,
  updateContacts,
};
