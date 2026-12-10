import data from "../mocks/accountsData";

// Dummy API. When the backend is ready, change only the functions in this file.
// Data resets when the page is refreshed.
let accounts = [...data];

const toRow = (a) => ({
  ...a,
  customerName: a.organizationName,
  customerPoc: `${a.pocFirstName} ${a.pocLastName}`.trim(),
});

export async function getAccounts({ type, page, pageSize }) {
  const list = accounts.filter((a) => a.accountType === type);
  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * pageSize;
  return { items: list.slice(start, start + pageSize).map(toRow), total: list.length, page: current, pageSize };
}

export async function getAccount(id) {
  return accounts.find((a) => a.id === Number(id)) ?? null;
}

export async function saveAccount(values) {
  if (values.id) {
    accounts = accounts.map((a) => (a.id === values.id ? { ...a, ...values } : a));
  } else {
    accounts = [...accounts, { ...values, id: Date.now(), active: true }];
  }
}

export async function deleteAccount(id) {
  accounts = accounts.filter((a) => a.id !== id);
}

export async function toggleAccountStatus(id) {
  accounts = accounts.map((a) => (a.id === id ? { ...a, active: !a.active } : a));
}
