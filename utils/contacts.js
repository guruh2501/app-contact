import Contact from "../models/contact.js";

// mengambil semua contact
const loadContact = async () => {
  return await Contact.find();
};

// mencari contact berdasarkan nama
const findContact = async (nama) => {
  return await Contact.findOne({
    nama: { $regex: `^${nama}$`, $options: "i" },
  });
};

// menambahkan contact
const addContact = async (contact) => {
  return await Contact.create(contact);
};

// mengecek nama duplikat
const cekDuplikat = async (nama) => {
  return await Contact.findOne({ nama });
};

// menghapus contact
const deleteContact = async (nama) => {
  return await Contact.deleteOne({ nama });
};

// mengubah contact
const updateContacts = async (contactBaru) => {
  const { oldNama, ...dataBaru } = contactBaru;

  return await Contact.updateOne({ nama: oldNama }, { $set: dataBaru });
};

export {
  loadContact,
  findContact,
  addContact,
  cekDuplikat,
  deleteContact,
  updateContacts,
};
